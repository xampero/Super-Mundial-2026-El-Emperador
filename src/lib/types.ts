// Core domain types for Super Mundial 2026 — El Emperador

export type MatchId = string;

export type MatchData = {
  t1: string;
  t2: string;
  date: string;
  g1: number | '';
  g2: number | '';
  locked?: boolean;
  round?: string; // only for elimination matches
};

export type GameState = {
  players: string[];
  pozo: { monto: number; aporte: number };
  gM: Record<MatchId, MatchData>;
  eM: Record<MatchId, MatchData>;
};

export type Prediction = { g1: number; g2: number };
export type Predictions = Record<string, Prediction>;

export type PlayerStats = {
  p: number;
  ex: number;
  w: number;
  zeros: number;
  consec: number;
  maxConsec: number;
  played: number;
  pct: number;
};

export type Honor = {
  key: string;
  emoji: string;
  title: string;
  winner: string | null;
  desc: string;
  stat: string;
  cls: string;
  funny?: boolean; // marks the "ironic" honores for funny certificates
};

export type AuditLog = {
  id: string;
  ts: number;
  tipo: 'pred_nueva' | 'pred_cambio' | 'pred_borrada' | 'resultado' | 'lock' | string;
  user: string;
  partido?: string;
  nuevo?: string;
  anterior?: string;
  resultado?: string;
  accion?: string;
};

export type SyncState = 'loading' | 'ok' | 'err';
