'use client';

// Global game store with real-time Firebase sync.
// Firebase connection is PRESERVED EXACTLY as in the original game HTML.

import { create } from 'zustand';
import {
  onSnapshot,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  doc,
  query,
  orderBy,
  limit as fbLimit,
} from 'firebase/firestore';
import { db, MAIN_REF, AUDIT_COL, ADMIN_USER, ADMIN_PASS } from '@/lib/firebase';
import { buildInitialMatches, R32_CROSSES } from '@/data/tournament';
import type {
  GameState,
  Predictions,
  MatchId,
  AuditLog,
  SyncState,
} from '@/lib/types';

type Store = {
  // Auth
  myName: string | null;
  isAdmin: boolean;
  loginOpen: boolean;

  // Sync
  sync: SyncState;
  syncMsg: string;

  // Data
  S: GameState;
  PREDS: Predictions;
  auditLogs: AuditLog[];

  // UI ephemeral
  goalPopKey: number;
  certHonorKey: string | null;

  // Subscriptions (kept on the store so HMR doesn't double-subscribe)
  _mainUnsub: (() => void) | null;
  _auditUnsub: (() => void) | null;

  // Actions
  openLogin: () => void;
  closeLogin: () => void;
  setMyName: (name: string) => Promise<void>;
  loginAdmin: (user: string, pass: string) => boolean;
  logout: () => void;
  initFromStorage: () => void;
  initFirebase: () => Promise<void>;

  savePred: (mid: MatchId, player: string, val: string) => Promise<void>;
  saveResult: (mid: MatchId, g1: number, g2: number) => Promise<void>;
  lockMatch: (mid: MatchId, lock: boolean) => Promise<void>;
  setElimTeam: (mid: MatchId, side: 't1' | 't2', team: string) => Promise<void>;
  addPlayer: (name: string) => Promise<void>;
  removePlayer: (name: string) => Promise<void>;
  setPozoAporte: (v: number) => Promise<void>;
  setPozoMonto: (v: number) => Promise<void>;
  resetTournament: () => Promise<void>;

  bumpGoal: () => void;
  openCert: (key: string) => void;
  closeCert: () => void;
};

const EMPTY_STATE: GameState = {
  players: [],
  pozo: { monto: 0, aporte: 0 },
  gM: {},
  eM: {},
};

export const useGame = create<Store>((set, get) => ({
  myName: null,
  isAdmin: false,
  loginOpen: false,

  sync: 'loading',
  syncMsg: 'Conectando con Firebase...',

  S: EMPTY_STATE,
  PREDS: {},
  auditLogs: [],

  goalPopKey: 0,
  certHonorKey: null,

  _mainUnsub: null,
  _auditUnsub: null,

  openLogin: () => set({ loginOpen: true }),
  closeLogin: () => set({ loginOpen: false }),

  setMyName: async (name) => {
    const n = name.trim();
    if (!n) return;
    if (n.toLowerCase() === ADMIN_USER.toLowerCase()) {
      alert('Ese nombre está reservado para el administrador.');
      return;
    }
    localStorage.setItem('prode26_name', n);
    localStorage.removeItem('prode26_admin');
    set({ myName: n, isAdmin: false, loginOpen: false });
    const S = get().S;
    if (!S.players.includes(n)) {
      try {
        await updateDoc(MAIN_REF, { players: [...S.players, n] });
      } catch {
        /* Firestore will reconcile on next snapshot */
      }
    }
  },

  loginAdmin: (user, pass) => {
    if (user === ADMIN_USER && pass === ADMIN_PASS) {
      localStorage.setItem('prode26_name', ADMIN_USER);
      localStorage.setItem('prode26_admin', '1');
      set({ myName: ADMIN_USER, isAdmin: true, loginOpen: false });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem('prode26_name');
    localStorage.removeItem('prode26_admin');
    if (typeof location !== 'undefined') location.reload();
  },

  initFromStorage: () => {
    const stored = localStorage.getItem('prode26_name');
    const isAdm = localStorage.getItem('prode26_admin') === '1';
    if (stored) {
      const validAdmin = isAdm && stored === ADMIN_USER;
      set({ myName: stored, isAdmin: !!validAdmin, loginOpen: false });
    } else {
      set({ loginOpen: true });
    }
  },

  initFirebase: async () => {
    if (get()._mainUnsub) return;

    set({ sync: 'loading', syncMsg: 'Conectando con Firebase...' });

    try {
      const snap = await getDoc(MAIN_REF);
      if (!snap.exists()) {
        const { gM, eM } = buildInitialMatches();
        await setDoc(MAIN_REF, {
          players: [],
          pozo: { monto: 0, aporte: 0 },
          gM,
          eM,
        });
      }

      const unsub = onSnapshot(MAIN_REF, async (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as any;
        const nextS: GameState = {
          players: data.players || [],
          pozo: data.pozo || { monto: 0, aporte: 0 },
          gM: data.gM || {},
          eM: data.eM || {},
        };
        set({ S: nextS });

        await loadAllPreds(nextS.players, set);

        // Migrate R32 crosses: if the admin is logged in and any e_r32_*
        // match in Firebase doesn't match the official confirmed cross,
        // push the correction. This runs on every snapshot but only writes
        // when there's an actual mismatch.
        migrateR32Crosses(nextS.eM, get().isAdmin);

        set({ sync: 'ok', syncMsg: 'Sincronizado en tiempo real ✓' });

        if (!get()._auditUnsub) {
          const q = query(AUDIT_COL, orderBy('ts', 'desc'), fbLimit(300));
          const audUnsub = onSnapshot(q, (asnap) => {
            const logs: AuditLog[] = asnap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as any),
            }));
            set({ auditLogs: logs });
          });
          set({ _auditUnsub: audUnsub });
        }
      });
      set({ _mainUnsub: unsub });
    } catch (e) {
      console.error(e);
      set({ sync: 'err', syncMsg: 'Error de conexión — revisa tu internet' });
    }
  },

  savePred: async (mid, player, val) => {
    const S = get().S;
    const matchData = (S.gM || {})[mid] || (S.eM || {})[mid];
    if (matchData && (matchData.locked || matchData.g1 !== '')) {
      alert('⏱ Las apuestas para este partido están cerradas.');
      return;
    }
    const trimmed = (val || '').trim();
    const parts = trimmed.split(/[-:]/).map((x) => parseInt(x.trim(), 10));
    const ref = doc(db, 'predicciones', player);
    const curPreds = get().PREDS[player] || {};
    const prevPred = curPreds[mid];

    if (!trimmed) {
      const next = { ...curPreds };
      delete next[mid];
      set((st) => ({ PREDS: { ...st.PREDS, [player]: next } }));
      await setDoc(ref, next);
      await logAudit('pred_borrada', {
        mid,
        partido: matchData ? `${matchData.t1} vs ${matchData.t2}` : '?',
        anterior: prevPred ? `${prevPred.g1}-${prevPred.g2}` : '—',
      }, get().myName);
      return;
    }

    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      const next = { ...curPreds, [mid]: { g1: parts[0], g2: parts[1] } };
      set((st) => ({ PREDS: { ...st.PREDS, [player]: next } }));
      await setDoc(ref, next);
      const tipo = prevPred ? 'pred_cambio' : 'pred_nueva';
      await logAudit(tipo, {
        mid,
        partido: matchData ? `${matchData.t1} vs ${matchData.t2}` : '?',
        nuevo: `${parts[0]}-${parts[1]}`,
        anterior: prevPred ? `${prevPred.g1}-${prevPred.g2}` : '—',
      }, get().myName);
      get().bumpGoal();
    }
  },

  saveResult: async (mid, g1, g2) => {
    if (!get().isAdmin) {
      alert('Solo el admin puede cargar resultados.');
      return;
    }
    const S = get().S;
    const field = S.gM[mid] ? `gM.${mid}` : `eM.${mid}`;
    const target = S.gM[mid] || S.eM[mid];
    if (!target) return;
    const prevRes = target.g1 !== '' ? `${target.g1}-${target.g2}` : '—';
    await updateDoc(MAIN_REF, {
      [`${field}.g1`]: g1,
      [`${field}.g2`]: g2,
    });
    await logAudit('resultado', {
      mid,
      partido: `${target.t1} vs ${target.t2}`,
      resultado: `${g1}-${g2}`,
      anterior: prevRes,
    }, get().myName);
    get().bumpGoal();
  },

  lockMatch: async (mid, lock) => {
    if (!get().isAdmin) return;
    const S = get().S;
    const field = S.gM[mid] ? `gM.${mid}.locked` : `eM.${mid}.locked`;
    await updateDoc(MAIN_REF, { [field]: lock });
    const target = (S.gM || {})[mid] || (S.eM || {})[mid];
    await logAudit('lock', {
      mid,
      partido: target ? `${target.t1} vs ${target.t2}` : '?',
      accion: lock ? 'CERRADO ⛔' : 'ABIERTO ✅',
    }, get().myName);
  },

  setElimTeam: async (mid, side, team) => {
    if (!get().isAdmin) return;
    const S = get().S;
    const field = `eM.${mid}.${side}`;
    const target = S.eM[mid];
    await updateDoc(MAIN_REF, { [field]: team });
    const other = side === 't1' ? target?.t2 : target?.t1;
    await logAudit('lock', {
      mid,
      partido: `${side === 't1' ? team : other} vs ${side === 't2' ? team : other}`,
      accion: `Definió ${side === 't1' ? 'local' : 'visitante'}: ${team}`,
    }, get().myName);
  },

  addPlayer: async (name) => {
    const S = get().S;
    if (!name.trim()) return;
    if (S.players.includes(name)) return;
    await updateDoc(MAIN_REF, { players: [...S.players, name] });
    get().bumpGoal();
  },

  removePlayer: async (name) => {
    if (!get().isAdmin) return;
    const confirmacion = prompt(`Para eliminar a "${name}" escribe su nombre exacto:`);
    if (confirmacion !== name) {
      alert('Nombre incorrecto. Operación cancelada.');
      return;
    }
    if (!confirm(`¿Quitar a ${name} definitivamente?`)) return;
    const S = get().S;
    await updateDoc(MAIN_REF, { players: S.players.filter((p) => p !== name) });
  },

  setPozoAporte: async (v) => {
    await updateDoc(MAIN_REF, { 'pozo.aporte': v, 'pozo.monto': 0 });
  },

  setPozoMonto: async (v) => {
    await updateDoc(MAIN_REF, { 'pozo.monto': v, 'pozo.aporte': 0 });
  },

  resetTournament: async () => {
    if (!get().isAdmin) {
      alert('Acceso denegado: Solo el Administrador (Emperador) puede reiniciar el juego.');
      return;
    }
    const ok = confirm(
      '¿Estás absolutamente seguro de reiniciar TODO el torneo? Esto borrará jugadores y puntuaciones.'
    );
    if (!ok) return;
    try {
      set({ sync: 'loading', syncMsg: 'Reiniciando base de datos...' });
      const { gM, eM } = buildInitialMatches();
      await setDoc(MAIN_REF, {
        players: [],
        pozo: { monto: 0, aporte: 0 },
        gM,
        eM,
      });
      alert('El torneo ha sido reiniciado con éxito.');
    } catch (e) {
      console.error(e);
      set({ sync: 'err', syncMsg: 'Error al reiniciar' });
    }
  },

  bumpGoal: () => set((st) => ({ goalPopKey: st.goalPopKey + 1 })),
  openCert: (key) => set({ certHonorKey: key }),
  closeCert: () => set({ certHonorKey: null }),
}));

// ─── module-level helpers ──────────────────────────────────

async function loadAllPreds(players: string[], set: (fn: any) => void) {
  const newPreds: Predictions = {};
  await Promise.all(
    players.map(async (p) => {
      try {
        const ref = doc(db, 'predicciones', p);
        const snap = await getDoc(ref);
        newPreds[p] = snap.exists() ? (snap.data() as any) : {};
      } catch {
        newPreds[p] = {};
      }
    })
  );
  set({ PREDS: newPreds });
}

async function logAudit(
  tipo: string,
  datos: Record<string, any>,
  user: string | null
) {
  try {
    await addDoc(AUDIT_COL, {
      ts: Date.now(),
      tipo,
      user: user || '?',
      ...datos,
    });
  } catch (e) {
    console.warn('Audit log failed:', e);
  }
}

/**
 * Migrate R32 crosses: overwrite t1/t2/date for any e_r32_* match in
 * Firebase that doesn't match the official confirmed cross. Only the
 * admin writes; non-admins silently skip. Idempotent — only writes
 * when there's an actual mismatch.
 */
async function migrateR32Crosses(
  eM: Record<string, any>,
  isAdmin: boolean
) {
  if (!isAdmin) return;
  const updates: Record<string, any> = {};
  let needsUpdate = false;
  R32_CROSSES.forEach((cross, i) => {
    const key = `e_r32_${i}`;
    const current = eM[key];
    if (!current) return;
    const mismatch =
      current.t1 !== cross.t1 || current.t2 !== cross.t2 || current.date !== cross.date;
    if (mismatch) {
      updates[`eM.${key}.t1`] = cross.t1;
      updates[`eM.${key}.t2`] = cross.t2;
      updates[`eM.${key}.date`] = cross.date;
      needsUpdate = true;
    }
  });
  if (needsUpdate) {
    try {
      await updateDoc(MAIN_REF, updates);
      console.log('[migrateR32Crosses] Firebase actualizado con cruces oficiales.');
    } catch (e) {
      console.warn('[migrateR32Crosses] Error migrando:', e);
    }
  }
}
