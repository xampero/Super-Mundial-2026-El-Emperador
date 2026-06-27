// Scoring & stats logic — preserved from the original game HTML.

import type { GameState, Predictions, PlayerStats, Prediction, MatchData } from './types';

// Multiplicador según fase eliminatoria (r32, r16, qf, sf, fin, tp)
export function getMultiplicador(mid: string): number {
  if (!mid || !mid.startsWith('e_')) return 1;
  const round = mid.split('_')[1];
  switch (round) {
    case 'r32':
      return 2;
    case 'r16':
      return 2;
    case 'qf':
      return 3;
    case 'sf':
      return 4;
    case 'fin':
      return 5;
    default:
      return 1; // tp y otros
  }
}

export function pts(
  mid: string,
  pred: Prediction | undefined,
  g1: number | '',
  g2: number | ''
): number | null {
  if (!pred || pred.g1 === '' || pred.g2 === '') return null;
  const pg1 = +pred.g1,
    pg2 = +pred.g2;
  const rg1 = +g1,
    rg2 = +g2;
  if (isNaN(pg1) || isNaN(pg2) || isNaN(rg1) || isNaN(rg2)) return null;

  let base = 0;
  if (pg1 === rg1 && pg2 === rg2) {
    base = 5;
  } else {
    const pd = pg1 - pg2;
    const rd = rg1 - rg2;
    if (Math.sign(pd) === Math.sign(rd) && pd === rd) {
      base = 3;
    } else if (Math.sign(pd) === Math.sign(rd)) {
      base = 1;
    }
  }
  const factor = getMultiplicador(mid);
  return base * factor;
}

export function statsV2(
  player: string,
  S: GameState,
  PREDS: Predictions
): PlayerStats {
  let p = 0,
    ex = 0,
    w = 0,
    zeros = 0,
    tempConsec = 0,
    maxConsec = 0,
    played = 0;
  const preds = PREDS[player] || {};
  const allM: Record<string, MatchData> = { ...(S.gM || {}), ...(S.eM || {}) };
  Object.entries(allM).forEach(([mid, m]) => {
    if (m.g1 === '') return;
    const pred = preds[mid];
    if (!pred) return;
    const v = pts(mid, pred, m.g1, m.g2);
    if (v === null) return;
    played++;
    p += v;
    if (+pred.g1 === +m.g1 && +pred.g2 === +m.g2) ex++;
    if (v >= 1) {
      w++;
      tempConsec++;
      if (tempConsec > maxConsec) maxConsec = tempConsec;
    } else {
      zeros++;
      tempConsec = 0;
    }
  });
  let consec = 0;
  const doneEntries = Object.entries(allM).filter(([, m]) => m.g1 !== '');
  for (let i = doneEntries.length - 1; i >= 0; i--) {
    const [mid, m] = doneEntries[i];
    const pred = preds[mid];
    if (!pred) break;
    const v = pts(mid, pred, m.g1, m.g2);
    if (v === null || v < 1) break;
    consec++;
  }
  const pct = played > 0 ? Math.round((ex / played) * 100) : 0;
  return { p, ex, w, zeros, consec, maxConsec, played, pct };
}

export function calcPozo(S: GameState) {
  const n = (S.players || []).length;
  const pozo = S.pozo || { monto: 0, aporte: 0 };
  const total = pozo.aporte > 0 ? n * pozo.aporte : pozo.monto;
  return {
    total,
    p1: Math.floor(total * 0.5),
    p2: Math.floor(total * 0.3),
    p3: Math.floor(total * 0.2),
  };
}
