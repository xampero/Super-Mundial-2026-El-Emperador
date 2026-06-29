'use client';

import { useMemo, useState } from 'react';
import { useGame } from '@/hooks/useGame';
import { pts, getMultiplicador } from '@/lib/scoring';

type FilterKey = 'all' | 'pred_nueva' | 'pred_cambio' | 'pred_borrada' | 'resultado' | 'lock';

const FILTERS: { key: FilterKey; label: string; cls?: string }[] = [
  { key: 'all', label: 'Todos 📋' },
  { key: 'pred_nueva', label: '✚ Nuevas', cls: 'f-green' },
  { key: 'pred_cambio', label: '✏️ Cambios', cls: 'f-red' },
  { key: 'pred_borrada', label: '✕ Borradas', cls: 'f-red' },
  { key: 'resultado', label: '⚽ Resultados', cls: 'f-gold' },
  { key: 'lock', label: '🔒 Bloqueos', cls: 'f-gold' },
];

export function AuditoriaSection() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const isAdmin = useGame((s) => s.isAdmin);
  const logs = useGame((s) => s.auditLogs);

  const [filter, setFilter] = useState<FilterKey>('all');
  const [search, setSearch] = useState('');

  const allM = useMemo(() => ({ ...(S.gM || {}), ...(S.eM || {}) }), [S]);
  const lockedMatches = useMemo(
    () => Object.entries(allM).filter(([, m]) => m.locked || m.g1 !== ''),
    [allM]
  );

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return (logs || []).filter((l) => {
      if (filter !== 'all' && l.tipo !== filter) return false;
      if (s) {
        const hay = `${l.user || ''} ${l.partido || ''} ${l.nuevo || ''} ${l.anterior || ''} ${l.resultado || ''}`.toLowerCase();
        if (!hay.includes(s)) return false;
      }
      return true;
    });
  }, [logs, filter, search]);

  return (
    <div className="pt-1 pb-6">
      {/* Hero */}
      <div
        className="rounded-2xl p-4 mb-3.5"
        style={{
          background: 'linear-gradient(135deg,rgba(255,79,106,.08),rgba(124,92,255,.08))',
          border: '1px solid rgba(255,79,106,.2)',
        }}
      >
        <div
          className="font-display text-2xl tracking-wider mb-1"
          style={{
            background: 'linear-gradient(90deg,var(--fire),var(--violet),var(--neon))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          🔍 Sistema de Auditoría Anti-Trampa
        </div>
        <div className="text-xs text-muted-ink flex items-center">
          <span
            className="inline-block w-[7px] h-[7px] rounded-full mr-1.5 pulse-dot"
            style={{ background: 'var(--pitch-green)', boxShadow: '0 0 6px var(--pitch-green)' }}
          />
          Registro en tiempo real de cada cambio · Apuestas visibles al cerrar el partido
        </div>
      </div>

      {/* KPIs */}
      <div
        className="grid gap-2.5 mb-3.5"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}
      >
        <Kpi value={String(logs.length)} label="Acciones registradas" color="neon" />
        <Kpi
          value={String(logs.filter((l) => l.tipo === 'pred_cambio').length)}
          label="Cambios de apuesta"
          sub="desde que empezó el juego"
          color="fire"
        />
        <Kpi
          value={String(logs.filter((l) => l.tipo === 'resultado').length)}
          label="Resultados cargados"
          color="gold"
        />
        <Kpi
          value={String(lockedMatches.filter(([, m]) => m.g1 !== '').length)}
          label="Partidos jugados"
          sub={`${lockedMatches.filter(([, m]) => m.locked && m.g1 === '').length} en juego ahora`}
          color="green"
        />
      </div>

      {/* Visible bets section */}
      {lockedMatches.length > 0 ? (
        <div
          className="rounded-2xl p-4 mb-3.5"
          style={{
            background: 'var(--card-panel)',
            border: '1px solid rgba(0,220,255,.2)',
          }}
        >
          <div className="font-display text-lg tracking-wider text-[var(--neon)] mb-2.5 flex items-center gap-2">
            👁️ Apuestas Visibles — Partidos Cerrados / En Juego
            <span className="text-[11px] text-muted-ink font-normal">({lockedMatches.length} partidos)</span>
          </div>
          <div className="text-[11px] text-muted-ink mb-2.5">
            Una vez cerradas las apuestas, todos pueden ver qué apostó cada uno.
          </div>
          <div className="space-y-2">
            {lockedMatches.map(([mid, m]) => (
              <LockedMatchBlock key={mid} mid={mid} m={m} players={S.players} preds={PREDS} />
            ))}
          </div>
        </div>
      ) : (
        <div
          className="rounded-2xl p-5 mb-3.5 text-center text-muted-ink text-sm"
          style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
        >
          ⏳ Cuando el admin cierre un partido, las apuestas de todos serán visibles aquí.
        </div>
      )}

      {/* Change log */}
      <div className="font-display text-xl tracking-wider text-[var(--gold)] mb-2.5">
        📋 Historial de Cambios
      </div>

      <div className="flex flex-wrap gap-2 mb-3 items-center">
        {FILTERS.map((f) => {
          const on = filter === f.key;
          const colorCls = f.cls;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className="text-[11px] font-bold px-3 py-1.5 rounded-full transition"
              style={{
                background: on
                  ? colorCls === 'f-red'
                    ? 'rgba(255,79,106,.12)'
                    : colorCls === 'f-gold'
                    ? 'rgba(245,200,66,.12)'
                    : colorCls === 'f-green'
                    ? 'rgba(0,255,157,.12)'
                    : 'rgba(0,220,255,.12)'
                  : 'transparent',
                border: `1px solid ${on ? (colorCls === 'f-red' ? 'var(--fire)' : colorCls === 'f-gold' ? 'var(--gold)' : colorCls === 'f-green' ? 'var(--pitch-green)' : 'var(--neon)') : 'var(--edge)'}`,
                color: on
                  ? colorCls === 'f-red'
                    ? 'var(--fire)'
                    : colorCls === 'f-gold'
                    ? 'var(--gold)'
                    : colorCls === 'f-green'
                    ? 'var(--pitch-green)'
                    : 'var(--neon)'
                  : 'var(--muted-ink)',
              }}
            >
              {f.label}
            </button>
          );
        })}
        <input
          type="text"
          placeholder="🔍 Buscar jugador o partido..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[140px] rounded-lg px-3 py-1.5 text-xs"
          style={{ background: 'rgba(0,0,0,.35)', border: '1px solid var(--edge)', color: 'var(--foreground)' }}
        />
      </div>

      <div className="text-[11px] text-muted-ink mb-2">
        Mostrando <strong style={{ color: 'var(--foreground)' }}>{filtered.length}</strong> de {logs.length} registros
      </div>

      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
      >
        <div
          className="grid gap-2 px-3.5 py-2"
          style={{
            gridTemplateColumns: '140px 80px 1fr 1fr 80px',
            background: 'rgba(0,0,0,.3)',
            borderBottom: '1px solid var(--edge)',
          }}
        >
          {['Fecha y hora', 'Tipo', 'Jugador', 'Partido', 'Detalle'].map((h) => (
            <span
              key={h}
              className="text-[10px] font-bold text-muted-ink uppercase tracking-wide"
            >
              {h}
            </span>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-8 text-muted-ink text-sm">Sin registros para este filtro 🔍</div>
        ) : (
          filtered.map((l) => (
            <div
              key={l.id}
              className="grid gap-2 px-3.5 py-2.5 items-center border-b border-[rgba(30,58,95,.25)] last:border-b-0 hover:bg-white/[0.02]"
              style={{ gridTemplateColumns: '140px 80px 1fr 1fr 80px' }}
            >
              <div className="text-[10px] text-muted-ink font-mono-jet leading-tight whitespace-pre-line">
                {fmtTs(l.ts)}
              </div>
              <Badge tipo={l.tipo} />
              <div className="text-xs font-bold text-[var(--neon)]">{l.user || '?'}</div>
              <div className="text-[11px] text-foreground">{l.partido || '—'}</div>
              <Detalle log={l} />
            </div>
          ))
        )}
      </div>

      {isAdmin && (
        <div
          className="rounded-2xl p-3.5 mt-3.5"
          style={{ background: 'rgba(255,79,106,.04)', border: '1px solid rgba(255,79,106,.15)' }}
        >
          <div className="text-xs font-bold text-[var(--fire)] mb-2">
            ⚠️ Panel Admin — Visibilidad del Log
          </div>
          <div className="text-[11px] text-muted-ink leading-relaxed">
            🔐 El log de auditoría es <strong style={{ color: 'var(--foreground)' }}>permanente e inmutable</strong> — nadie puede borrar registros, ni el admin.
            <br />
            👁️ Todos los jugadores pueden ver el historial de cambios para garantizar transparencia.
            <br />
            ⛔ Si detectas apuestas cambiadas después del inicio del partido, revisa la columna "Tipo" = <span style={{ color: '#ffa500' }}>✏️ Cambio</span>.
          </div>
        </div>
      )}
    </div>
  );
}

function LockedMatchBlock({
  mid,
  m,
  players,
  preds,
}: {
  mid: string;
  m: any;
  players: string[];
  preds: any;
}) {
  const isDone = m.g1 !== '';
  return (
    <div
      className="rounded-lg p-3"
      style={{ background: 'rgba(0,0,0,.2)', border: '1px solid var(--edge)' }}
    >
      <div className="text-sm font-bold text-foreground mb-2">
        {m.t1} vs {m.t2}{' '}
        <span className="text-[10px] text-muted-ink">{m.date || ''}</span>
        {isDone ? (
          <span
            className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(0,255,157,.12)',
              color: 'var(--pitch-green)',
              border: '1px solid rgba(0,255,157,.25)',
            }}
          >
            ✅ {m.g1}-{m.g2}
          </span>
        ) : (
          <span
            className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(255,165,0,.15)',
              color: '#ffa500',
              border: '1px solid rgba(255,165,0,.3)',
            }}
          >
            ⏳ En juego
          </span>
        )}
      </div>
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))' }}
      >
        {players.map((p) => {
          const pred = (preds[p] || {})[mid];
          if (!pred) {
            return (
              <div
                key={p}
                className="rounded-lg p-2 text-center"
                style={{ background: 'rgba(10,20,40,.6)', border: '1px solid var(--edge)' }}
              >
                <div className="text-[10px] font-bold text-muted-ink mb-0.5">{p}</div>
                <div className="text-sm font-bold font-mono-jet" style={{ color: 'var(--muted-ink)' }}>
                  —
                </div>
              </div>
            );
          }
          // pts() already returns base × factor. Use base to classify.
          const v = isDone ? pts(mid, pred, m.g1, m.g2) : null;
          let cls = '';
          let label = '';
          let col = 'var(--muted-ink)';
          if (v !== null) {
            const factor = getMultiplicador(mid);
            const base = factor > 0 ? v / factor : v;
            if (base === 5) {
              cls = 'rgba(245,200,66,.5)';
              col = 'var(--gold)';
              label = `🎯 ${v} pts`;
            } else if (base === 3) {
              cls = 'rgba(0,255,157,.4)';
              col = 'var(--pitch-green)';
              label = `✓ ${v} pts`;
            } else if (base === 1) {
              cls = 'rgba(0,220,255,.3)';
              col = 'var(--neon)';
              label = `✓ ${v} pt${v !== 1 ? 's' : ''}`;
            } else {
              cls = 'rgba(255,79,106,.3)';
              col = 'var(--fire)';
              label = '✗ 0 pts';
            }
          } else {
            cls = 'rgba(255,165,0,.3)';
            label = '🔒';
          }
          return (
            <div
              key={p}
              className="rounded-lg p-2 text-center"
              style={{ background: 'rgba(10,20,40,.6)', border: `1px solid ${cls}` }}
            >
              <div className="text-[10px] font-bold text-muted-ink mb-0.5">{p}</div>
              <div className="text-sm font-bold font-mono-jet text-foreground">
                {pred.g1}-{pred.g2}
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: col }}>
                {label}
              </div>
            </div>
          );
        })}
        {!players.length && (
          <span className="text-muted-ink text-xs">Sin apuestas</span>
        )}
      </div>
    </div>
  );
}

function fmtTs(ts: number) {
  if (!ts) return '—';
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}\n${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function Badge({ tipo }: { tipo: string }) {
  const map: Record<string, { txt: string; bg: string; col: string; border: string }> = {
    pred_nueva: { txt: '✚ Nueva', bg: 'rgba(0,255,157,.12)', col: 'var(--pitch-green)', border: 'rgba(0,255,157,.25)' },
    pred_cambio: { txt: '✏️ Cambio', bg: 'rgba(255,165,0,.12)', col: '#ffa500', border: 'rgba(255,165,0,.3)' },
    pred_borrada: { txt: '✕ Borrada', bg: 'rgba(255,79,106,.12)', col: 'var(--fire)', border: 'rgba(255,79,106,.25)' },
    resultado: { txt: '⚽ Resultado', bg: 'rgba(124,92,255,.15)', col: 'var(--violet)', border: 'rgba(124,92,255,.3)' },
    lock: { txt: '🔒 Bloqueo', bg: 'rgba(245,200,66,.12)', col: 'var(--gold)', border: 'rgba(245,200,66,.25)' },
  };
  const cfg = map[tipo] || { txt: tipo, bg: 'var(--card-panel)', col: 'var(--muted-ink)', border: 'var(--edge)' };
  return (
    <span
      className="text-[10px] font-bold px-2 py-1 rounded-full text-center whitespace-nowrap"
      style={{ background: cfg.bg, color: cfg.col, border: `1px solid ${cfg.border}` }}
    >
      {cfg.txt}
    </span>
  );
}

function Detalle({ log }: { log: any }) {
  if (log.tipo === 'pred_nueva') return <span style={{ color: 'var(--pitch-green)', fontWeight: 700 }}>{log.nuevo}</span>;
  if (log.tipo === 'pred_cambio')
    return (
      <span className="font-mono-jet text-[11px] text-muted-ink">
        <span style={{ color: 'var(--fire)' }}>{log.anterior}</span> →{' '}
        <span style={{ color: 'var(--pitch-green)', fontWeight: 700 }}>{log.nuevo}</span>
      </span>
    );
  if (log.tipo === 'pred_borrada')
    return (
      <span className="font-mono-jet text-[11px]">
        Borró <span style={{ color: 'var(--fire)' }}>{log.anterior}</span>
      </span>
    );
  if (log.tipo === 'resultado') {
    const prev = log.anterior && log.anterior !== '—' ? `(antes: ${log.anterior}) ` : '';
    return (
      <span className="font-mono-jet text-[11px]">
        <span style={{ color: 'var(--fire)' }}>{prev}</span>
        <span style={{ color: 'var(--pitch-green)', fontWeight: 700 }}>{log.resultado}</span>
      </span>
    );
  }
  if (log.tipo === 'lock') return <span className="text-[11px] text-foreground">{log.accion}</span>;
  return <span>—</span>;
}

function Kpi({
  value,
  label,
  sub,
  color,
}: {
  value: string;
  label: string;
  sub?: string;
  color: 'gold' | 'green' | 'neon' | 'violet' | 'fire';
}) {
  const colorVar =
    color === 'gold'
      ? 'var(--gold)'
      : color === 'green'
      ? 'var(--pitch-green)'
      : color === 'neon'
      ? 'var(--neon)'
      : color === 'violet'
      ? 'var(--violet)'
      : 'var(--fire)';
  return (
    <div
      className="rounded-2xl p-3.5 relative overflow-hidden"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${colorVar}, var(--violet))` }}
      />
      <div className="font-display text-3xl leading-none mb-0.5" style={{ color: colorVar }}>
        {value}
      </div>
      <div className="text-[10px] text-muted-ink font-semibold uppercase tracking-wide">{label}</div>
      {sub && <div className="text-[11px] text-muted-ink mt-0.5">{sub}</div>}
    </div>
  );
}
