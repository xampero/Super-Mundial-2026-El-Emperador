'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { pts, getMultiplicador } from '@/lib/scoring';
import { GROUPS } from '@/data/tournament';
import { relativeDayLabel, isUpcoming } from '@/lib/dates';
import type { MatchData, MatchId } from '@/lib/types';

type Props = {
  id: MatchId;
  m: MatchData;
  isElim?: boolean;
  /** Optional small badge shown at the top-right of the card (e.g. "Grupo A"). */
  groupBadge?: string;
};

// Flat list of all 48 teams (flag + name) for the elimination-team selector.
const ALL_TEAMS: string[] = Object.values(GROUPS).flat();

/**
 * Split a team string like "🇦🇷 Argentina" into { flag, name }.
 * Handles multi-codepoint flag emoji (England, Scotland) via code-point walk.
 */
function splitFlag(team: string): { flag: string; name: string } {
  const chars = Array.from(team || '');
  const flag: string[] = [];
  let i = 0;
  while (i < chars.length) {
    const cp = chars[i].codePointAt(0) || 0;
    // Regional indicator symbol range (flag sequences) or tag sequences
    if ((cp >= 0x1f1e6 && cp <= 0x1f1ff) || (cp >= 0xe0020 && cp <= 0xe007f)) {
      flag.push(chars[i]);
      i++;
    } else if (chars[i] === ' ' || /\s/.test(chars[i])) {
      i++; // skip the space between flag and name
      break;
    } else {
      break;
    }
  }
  return { flag: flag.join(''), name: chars.slice(i).join('').trim() || team };
}

/**
 * MatchCard — FIFA Ultimate Team–inspired match card.
 * v2: more breathing room, FUT rating badge, larger flags, cleaner prediction grid.
 */
export function MatchCard({ id, m, isElim, groupBadge }: Props) {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const myName = useGame((s) => s.myName);
  const isAdmin = useGame((s) => s.isAdmin);
  const savePred = useGame((s) => s.savePred);
  const saveResult = useGame((s) => s.saveResult);
  const lockMatch = useGame((s) => s.lockMatch);
  const setElimTeam = useGame((s) => s.setElimTeam);

  const done = m.g1 !== '' && m.g2 !== '';
  const locked = !!m.locked && !done;
  const pend =
    isElim && (m.t1.startsWith('Por definir') || m.t2.startsWith('Por definir'));
  const myPred = (PREDS[myName || ''] || {})[id];
  const upcoming = isUpcoming(m.date);
  const dayLabel = relativeDayLabel(m.date);

  // Tier for the card chrome (FUT-style)
  const tier = done ? 'gold' : locked ? 'special' : upcoming ? 'silver' : 'bronze';
  const tierClass =
    tier === 'gold'
      ? 'fut-card-gold'
      : tier === 'special'
      ? 'fut-card-special'
      : tier === 'silver'
      ? 'fut-card-silver'
      : 'fut-card-bronze';

  // My points on this match (for the rating badge). pts() already returns
  // base × factor; we use the base to classify the emoji/color.
  const myPts = done && myPred ? pts(id, myPred, m.g1, m.g2) : null;
  const myBase = myPts !== null ? (() => {
    const f = getMultiplicador(id);
    return f > 0 ? myPts / f : myPts;
  })() : null;
  const ratingBadge =
    myPts !== null && myBase !== null
      ? {
          num: myPts,
          label: myBase === 5 ? '🎯' : 'PTS',
          color:
            myBase >= 3 ? 'var(--pitch-green)' : myBase >= 1 ? 'var(--gold)' : 'var(--fire)',
        }
      : null;

  const t1 = splitFlag(m.t1);
  const t2 = splitFlag(m.t2);

  const r1Ref = useRef<HTMLInputElement>(null);
  const r2Ref = useRef<HTMLInputElement>(null);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={`relative rounded-2xl p-3.5 mb-2.5 ${tierClass}`}
      style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.35)' }}
    >
      {/* FUT rating badge (top-left corner, like a FUT player card) */}
      {ratingBadge && (
        <div
          className="absolute -top-1 -left-1 flex flex-col items-center justify-center rounded-xl px-2 py-1 min-w-[42px]"
          style={{
            background: 'linear-gradient(160deg, #050d1a, #0a1428)',
            border: `1.5px solid ${ratingBadge.color}`,
            boxShadow: `0 0 12px ${ratingBadge.color}40`,
          }}
        >
          <span className="font-display text-xl leading-none" style={{ color: ratingBadge.color }}>
            {ratingBadge.num}
          </span>
          <span className="text-[8px] font-bold tracking-wider text-muted-ink">{ratingBadge.label}</span>
        </div>
      )}

      {/* Top row: date pill + teams + status */}
      <div className="flex items-center gap-3 mb-3 pl-1">
        {/* Date / kickoff pill */}
        <div
          className="flex flex-col items-center justify-center rounded-xl px-2.5 py-1.5 min-w-[58px] flex-shrink-0"
          style={{
            background: upcoming ? 'rgba(0,255,157,.08)' : 'rgba(0,0,0,.35)',
            border: `1px solid ${upcoming ? 'rgba(0,255,157,.3)' : 'var(--edge)'}`,
          }}
        >
          <span
            className="font-display text-base leading-none"
            style={{ color: upcoming ? 'var(--pitch-green)' : 'var(--gold)' }}
          >
            {m.date?.split(/[·.]/)[0].trim() || '—'}
          </span>
          <span className="text-[9px] text-muted-ink mt-0.5 font-semibold">{dayLabel}</span>
        </div>

        {/* Teams with big flags */}
        <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-2xl flex-shrink-0 leading-none">{t1.flag}</span>
            <span className="text-sm font-bold text-foreground truncate" title={m.t1}>
              {t1.name}
            </span>
          </div>

          {done ? (
            <div className="flex items-center gap-1.5 px-2 flex-shrink-0">
              <span className="font-display text-3xl text-gold-metallic leading-none">{m.g1}</span>
              <span className="text-muted-ink text-sm font-bold">-</span>
              <span className="font-display text-3xl text-gold-metallic leading-none">{m.g2}</span>
            </div>
          ) : (
            <span className="font-display text-lg px-2 text-muted-ink flex-shrink-0">VS</span>
          )}

          <div className="flex items-center gap-2 min-w-0 flex-1 justify-end">
            <span className="text-sm font-bold text-foreground text-right truncate" title={m.t2}>
              {t2.name}
            </span>
            <span className="text-2xl flex-shrink-0 leading-none">{t2.flag}</span>
          </div>
        </div>
      </div>

      {/* Status + group badges row */}
      <div className="flex items-center gap-2 mb-2.5 flex-wrap">
        {done ? (
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(0,255,157,.12)',
              color: 'var(--pitch-green)',
              border: '1px solid rgba(0,255,157,.25)',
            }}
          >
            ✓ Finalizado
          </span>
        ) : locked ? (
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(255,165,0,.15)',
              color: '#ffa500',
              border: '1px solid rgba(255,165,0,.3)',
            }}
          >
            🔒 En curso
          </span>
        ) : (
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap"
            style={{
              background: upcoming && !pend ? 'rgba(0,220,255,.1)' : 'rgba(30,58,95,.8)',
              color: upcoming && !pend ? 'var(--neon)' : 'var(--muted-ink)',
              border: upcoming && !pend ? '1px solid rgba(0,220,255,.25)' : 'none',
            }}
          >
            {pend ? 'Equipos por definir' : upcoming ? '⏰ Puedes apostar' : 'Pendiente'}
          </span>
        )}
        {groupBadge && (
          <span
            className="text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(124,92,255,.15)',
              color: 'var(--violet)',
              border: '1px solid rgba(124,92,255,.3)',
            }}
          >
            {groupBadge}
          </span>
        )}
        {/* My prediction status chip */}
        {!done && !locked && !pend && myName && (
          <span
            className="text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ml-auto"
            style={
              myPred
                ? {
                    background: 'rgba(0,255,157,.1)',
                    color: 'var(--pitch-green)',
                    border: '1px solid rgba(0,255,157,.25)',
                  }
                : {
                    background: 'rgba(255,79,106,.1)',
                    color: 'var(--fire)',
                    border: '1px solid rgba(255,79,106,.25)',
                  }
            }
          >
            {myPred ? '✓ Tu apuesta cargada' : '✕ Sin apostar aún'}
          </span>
        )}
      </div>

      {/* Admin panel — define elimination teams when "Por definir" */}
      {pend && isAdmin && (
        <div
          className="rounded-xl p-2.5 mb-2.5"
          style={{ background: 'rgba(124,92,255,.06)', border: '1px solid rgba(124,92,255,.25)' }}
        >
          <div className="text-[10px] font-bold mb-2" style={{ color: 'var(--violet)' }}>
            👑 DEFINIR CLASIFICADOS — selecciona los equipos que pasaron a esta llave
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[9px] text-muted-ink font-bold uppercase block mb-1">Local</label>
              <select
                value={m.t1 === 'Por definir' ? '' : m.t1}
                onChange={(e) => e.target.value && setElimTeam(id, 't1', e.target.value)}
                className="w-full rounded-lg bg-black/40 border border-[var(--edge)] text-foreground text-xs py-1.5 px-2"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                <option value="">— elegir —</option>
                {ALL_TEAMS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[9px] text-muted-ink font-bold uppercase block mb-1">Visitante</label>
              <select
                value={m.t2 === 'Por definir' ? '' : m.t2}
                onChange={(e) => e.target.value && setElimTeam(id, 't2', e.target.value)}
                className="w-full rounded-lg bg-black/40 border border-[var(--edge)] text-foreground text-xs py-1.5 px-2"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              >
                <option value="">— elegir —</option>
                {ALL_TEAMS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Admin panel */}
      {!done && !pend && isAdmin && (
        <div
          className="rounded-xl p-2 mb-2.5 flex flex-wrap items-center gap-1.5"
          style={{ background: 'rgba(245,200,66,.05)', border: '1px solid rgba(245,200,66,.15)' }}
        >
          <span className="text-[10px] text-[var(--gold)] font-bold mr-1">👑</span>
          {locked ? (
            <>
              <input
                ref={r1Ref}
                type="number"
                min={0}
                max={20}
                placeholder="L"
                className="w-11 text-center rounded-lg bg-black/40 border border-[var(--edge)] text-foreground py-1.5 font-mono-jet text-sm"
              />
              <span className="text-muted-ink font-bold">–</span>
              <input
                ref={r2Ref}
                type="number"
                min={0}
                max={20}
                placeholder="V"
                className="w-11 text-center rounded-lg bg-black/40 border border-[var(--edge)] text-foreground py-1.5 font-mono-jet text-sm"
              />
              <button
                onClick={() => {
                  const g1 = parseInt(r1Ref.current?.value || '', 10);
                  const g2 = parseInt(r2Ref.current?.value || '', 10);
                  if (!isNaN(g1) && !isNaN(g2)) saveResult(id, g1, g2);
                }}
                className="text-[11px] font-bold rounded-lg px-3 py-1.5 ml-1 transition hover:brightness-125"
                style={{
                  background: 'rgba(0,220,255,.1)',
                  border: '1px solid rgba(0,220,255,.35)',
                  color: 'var(--neon)',
                }}
              >
                ✓ Guardar
              </button>
              <button
                onClick={() => lockMatch(id, false)}
                className="text-[11px] font-bold rounded-lg px-3 py-1.5 ml-auto transition hover:brightness-125"
                style={{
                  background: 'rgba(255,79,106,.12)',
                  border: '1px solid rgba(255,79,106,.3)',
                  color: 'var(--fire)',
                }}
              >
                🔓 Reabrir
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => lockMatch(id, true)}
                className="text-[11px] font-bold rounded-lg px-3 py-1.5 transition hover:brightness-125"
                style={{
                  background: 'rgba(255,165,0,.15)',
                  border: '1px solid rgba(255,165,0,.4)',
                  color: '#ffa500',
                }}
              >
                🔒 Cerrar apuestas
              </button>
              <span className="text-[10px] text-muted-ink mx-1">o resultado directo:</span>
              <input
                ref={r1Ref}
                type="number"
                min={0}
                max={20}
                placeholder="L"
                className="w-11 text-center rounded-lg bg-black/40 border border-[var(--edge)] text-foreground py-1.5 font-mono-jet text-sm"
              />
              <span className="text-muted-ink font-bold">–</span>
              <input
                ref={r2Ref}
                type="number"
                min={0}
                max={20}
                placeholder="V"
                className="w-11 text-center rounded-lg bg-black/40 border border-[var(--edge)] text-foreground py-1.5 font-mono-jet text-sm"
              />
              <button
                onClick={() => {
                  const g1 = parseInt(r1Ref.current?.value || '', 10);
                  const g2 = parseInt(r2Ref.current?.value || '', 10);
                  if (!isNaN(g1) && !isNaN(g2)) saveResult(id, g1, g2);
                }}
                className="text-[11px] font-bold rounded-lg px-3 py-1.5 transition hover:brightness-125"
                style={{
                  background: 'rgba(0,220,255,.1)',
                  border: '1px solid rgba(0,220,255,.35)',
                  color: 'var(--neon)',
                }}
              >
                ✓ Guardar
              </button>
            </>
          )}
        </div>
      )}

      {/* Predictions grid — more breathing room, cleaner cells */}
      {S.players.length > 0 && (
        <div
          className="grid gap-2 mt-1"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))' }}
        >
          {S.players.map((p) => {
            const pred = (PREDS[p] || {})[id];
            const isMe = p === myName;
            // pts() already returns base × factor. To classify the badge
            // (exacto / misma diferencia / solo ganador / nada) we need the
            // BASE value (5/3/1/0), so we divide by the factor.
            let badge = '';
            let col = 'var(--muted-ink)';
            let baseVal: number | null = null;
            let realPts: number | null = null;
            if (done && pred) {
              const v = pts(id, pred, m.g1, m.g2);
              if (v !== null) {
                realPts = v;
                const factor = getMultiplicador(id);
                baseVal = factor > 0 ? v / factor : v;
                if (baseVal === 5) {
                  badge = ` 🎯`;
                  col = 'var(--pitch-green)';
                } else if (baseVal === 3) {
                  badge = ` ✓`;
                  col = 'var(--neon)';
                } else if (baseVal === 1) {
                  badge = ` +`;
                  col = 'var(--gold)';
                } else {
                  col = 'var(--fire)';
                }
              }
            }

            // Background tint based on base points for done matches
            let cellBg = isMe ? 'rgba(0,220,255,.06)' : 'rgba(10,20,40,.6)';
            let cellBorder = isMe ? 'rgba(0,220,255,.35)' : 'var(--edge)';
            if (done && pred && baseVal !== null) {
              if (baseVal === 5) {
                cellBg = 'rgba(245,200,66,.08)';
                cellBorder = 'rgba(245,200,66,.4)';
              } else if (baseVal === 3) {
                cellBg = 'rgba(0,255,157,.06)';
                cellBorder = 'rgba(0,255,157,.3)';
              } else if (baseVal === 1) {
                cellBg = 'rgba(0,220,255,.05)';
                cellBorder = 'rgba(0,220,255,.3)';
              }
            }

            return (
              <div
                key={p}
                className="rounded-lg px-2 py-1.5"
                style={{ background: cellBg, border: `1px solid ${cellBorder}` }}
              >
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-[10px] text-muted-ink font-semibold truncate flex-1">
                    {p}
                    {isMe ? ' ✏️' : ''}
                  </span>
                </div>
                {done && pred ? (
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-sm font-bold font-mono-jet" style={{ color: col }}>
                      {pred.g1}–{pred.g2}
                    </span>
                    {badge && (
                      <span className="text-[10px] font-bold" style={{ color: col }}>
                        {badge}
                      </span>
                    )}
                    {realPts !== null && (
                      <span className="text-[10px] font-bold ml-auto font-mono-jet" style={{ color: col }}>
                        +{realPts}
                      </span>
                    )}
                  </div>
                ) : done && !pred ? (
                  <div className="text-xs font-mono-jet" style={{ color: 'rgba(106,138,173,.3)' }}>
                    —
                  </div>
                ) : locked ? (
                  pred ? (
                    <div className="text-xs font-bold font-mono-jet" style={{ color: 'var(--gold)' }}>
                      🔒 {pred.g1}–{pred.g2}
                    </div>
                  ) : (
                    <div className="text-xs font-mono-jet" style={{ color: 'rgba(106,138,173,.3)' }}>
                      — cerrado
                    </div>
                  )
                ) : !pend && isMe ? (
                  <input
                    type="text"
                    placeholder="2-1"
                    defaultValue={pred ? `${pred.g1}-${pred.g2}` : ''}
                    onBlur={(e) => savePred(id, p, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                    }}
                    className="w-full bg-transparent border-b border-[var(--edge)] text-foreground text-xs py-0.5 outline-none font-mono-jet focus:border-[var(--neon)] transition-colors"
                  />
                ) : !done && pred ? (
                  <div className="text-[10px] font-bold" style={{ color: 'var(--pitch-green)' }}>
                    ✓ listo
                  </div>
                ) : (
                  <div className="text-xs font-mono-jet" style={{ color: 'rgba(106,138,173,.25)' }}>
                    —
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
