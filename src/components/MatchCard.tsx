'use client';

import { useRef } from 'react';
import { useGame } from '@/hooks/useGame';
import { pts } from '@/lib/scoring';
import { relativeDayLabel, isUpcoming } from '@/lib/dates';
import type { MatchData, MatchId } from '@/lib/types';

type Props = {
  id: MatchId;
  m: MatchData;
  isElim?: boolean;
  /** Optional small badge shown at the top-right of the card (e.g. "Grupo A"). */
  groupBadge?: string;
};

/**
 * MatchCard — FIFA Ultimate Team–inspired match card.
 * Shows the two teams side-by-side with a big "VS" in the middle,
 * the date as a "kickoff" pill, status badges, and a prediction grid.
 */
export function MatchCard({ id, m, isElim, groupBadge }: Props) {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const myName = useGame((s) => s.myName);
  const isAdmin = useGame((s) => s.isAdmin);
  const savePred = useGame((s) => s.savePred);
  const saveResult = useGame((s) => s.saveResult);
  const lockMatch = useGame((s) => s.lockMatch);

  const done = m.g1 !== '' && m.g2 !== '';
  const locked = !!m.locked && !done;
  const pend = isElim && (m.t1 === 'Por definir' || m.t2 === 'Por definir');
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

  const r1Ref = useRef<HTMLInputElement>(null);
  const r2Ref = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`relative rounded-xl p-3 mb-2 transition-all ${tierClass}`}
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.3)' }}
    >
      {/* Top row: date + teams + status */}
      <div className="flex items-center gap-2.5 mb-2">
        <div
          className="flex flex-col items-center justify-center rounded-lg px-2 py-1 min-w-[52px]"
          style={{
            background: upcoming ? 'rgba(0,255,157,.08)' : 'rgba(0,0,0,.3)',
            border: `1px solid ${upcoming ? 'rgba(0,255,157,.3)' : 'var(--edge)'}`,
          }}
        >
          <span
            className="font-display text-sm leading-none"
            style={{ color: upcoming ? 'var(--pitch-green)' : 'var(--gold)' }}
          >
            {m.date?.split(/[·.]/)[0].trim() || '—'}
          </span>
          <span className="text-[9px] text-muted-ink mt-0.5">{dayLabel}</span>
        </div>

        {/* Teams + VS */}
        <div className="flex-1 flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground truncate" title={m.t1}>
            {m.t1}
          </span>
          {done ? (
            <span className="font-display text-2xl px-2 text-gold-metallic">
              {m.g1}
              <span className="mx-1 text-muted-ink text-base">-</span>
              {m.g2}
            </span>
          ) : (
            <span className="font-display text-base px-2 text-muted-ink">VS</span>
          )}
          <span className="text-sm font-semibold text-foreground text-right truncate" title={m.t2}>
            {m.t2}
          </span>
        </div>

        {/* Status badge */}
        {done ? (
          <span
            className="text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(0,255,157,.12)',
              color: 'var(--pitch-green)',
              border: '1px solid rgba(0,255,157,.25)',
            }}
          >
            ✓
          </span>
        ) : locked ? (
          <span
            className="text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(255,165,0,.15)',
              color: '#ffa500',
              border: '1px solid rgba(255,165,0,.3)',
            }}
          >
            🔒
          </span>
        ) : (
          <span
            className="text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap"
            style={{
              background: 'rgba(30,58,95,.8)',
              color: 'var(--muted-ink)',
            }}
          >
            {upcoming ? 'Próximo' : 'Pendiente'}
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
      </div>

      {/* Admin panel */}
      {!done && !pend && isAdmin && (
        <div
          className="rounded-lg p-1.5 mb-2 flex flex-wrap items-center gap-1.5"
          style={{ background: 'rgba(245,200,66,.04)' }}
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
                className="w-10 text-center rounded bg-black/40 border border-[var(--edge)] text-foreground py-1 font-mono-jet"
              />
              <span className="text-muted-ink font-bold">–</span>
              <input
                ref={r2Ref}
                type="number"
                min={0}
                max={20}
                placeholder="V"
                className="w-10 text-center rounded bg-black/40 border border-[var(--edge)] text-foreground py-1 font-mono-jet"
              />
              <button
                onClick={() => {
                  const g1 = parseInt(r1Ref.current?.value || '', 10);
                  const g2 = parseInt(r2Ref.current?.value || '', 10);
                  if (!isNaN(g1) && !isNaN(g2)) saveResult(id, g1, g2);
                }}
                className="text-[11px] font-bold rounded px-2.5 py-1 ml-1"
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
                className="text-[11px] font-bold rounded px-2.5 py-1 ml-auto"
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
                className="text-[11px] font-bold rounded px-2.5 py-1"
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
                className="w-10 text-center rounded bg-black/40 border border-[var(--edge)] text-foreground py-1 font-mono-jet"
              />
              <span className="text-muted-ink font-bold">–</span>
              <input
                ref={r2Ref}
                type="number"
                min={0}
                max={20}
                placeholder="V"
                className="w-10 text-center rounded bg-black/40 border border-[var(--edge)] text-foreground py-1 font-mono-jet"
              />
              <button
                onClick={() => {
                  const g1 = parseInt(r1Ref.current?.value || '', 10);
                  const g2 = parseInt(r2Ref.current?.value || '', 10);
                  if (!isNaN(g1) && !isNaN(g2)) saveResult(id, g1, g2);
                }}
                className="text-[11px] font-bold rounded px-2.5 py-1"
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

      {/* Predictions grid */}
      {S.players.length > 0 && (
        <div className="grid gap-1.5 mt-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(86px, 1fr))' }}>
          {S.players.map((p) => {
            const pred = (PREDS[p] || {})[id];
            const isMe = p === myName;
            let badge = '';
            let col = 'var(--muted-ink)';
            if (done && pred) {
              const v = pts(id, pred, m.g1, m.g2);
              if (v === 5) {
                badge = ' +5🎯';
                col = 'var(--pitch-green)';
              } else if (v === 3) {
                badge = ' +3✓';
                col = 'var(--neon)';
              } else if (v === 1) {
                badge = ' +1';
                col = 'var(--gold)';
              } else {
                badge = ' 0';
                col = 'var(--fire)';
              }
            }

            return (
              <div
                key={p}
                className="rounded-lg p-1.5"
                style={{
                  background: isMe ? 'rgba(0,220,255,.06)' : 'rgba(10,20,40,.7)',
                  border: `1px solid ${isMe ? 'rgba(0,220,255,.35)' : 'var(--edge)'}`,
                }}
              >
                <div className="text-[10px] text-muted-ink font-semibold mb-0.5 truncate">
                  {p}
                  {isMe ? ' ✏️' : ''}
                </div>
                {done && pred ? (
                  <div className="text-xs font-bold font-mono-jet" style={{ color: col }}>
                    {pred.g1}–{pred.g2}
                    <span className="text-[10px]">{badge}</span>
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
                    placeholder="ej: 2-1"
                    defaultValue={pred ? `${pred.g1}-${pred.g2}` : ''}
                    onBlur={(e) => savePred(id, p, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                    }}
                    className="w-full bg-transparent border-b border-[var(--edge)] text-foreground text-[11px] py-0.5 outline-none font-mono-jet focus:border-[var(--neon)]"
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
    </div>
  );
}
