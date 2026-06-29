'use client';

import { useGame } from '@/hooks/useGame';
import { EROUNDS } from '@/data/tournament';
import { MatchCard } from '@/components/MatchCard';

/**
 * ElimSection — elimination rounds (32avos → final).
 * Matches are listed per round. The teams "Por definir" until groups resolve.
 */
export function ElimSection() {
  const S = useGame((s) => s.S);

  return (
    <div className="pt-1 pb-6">
      <div
        className="rounded-lg px-4 py-2.5 mb-4 text-xs"
        style={{
          background: 'var(--card-panel)',
          border: '1px solid var(--edge)',
          color: 'var(--muted-ink)',
        }}
      >
        🏆 ¡Cruces de 32avos de final confirmados! Ya puedes apostar en los partidos con ambos equipos definidos. Los que dicen "Por definir" esperan el resultado de los mejores terceros. Multiplicadores de puntos: ×2 Octavos · ×3 Cuartos · ×4 Semis · ×5 Final.
      </div>

      {EROUNDS.map((r) => {
        const matches = [];
        for (let i = 0; i < r.count; i++) {
          const id = `e_${r.id}_${i}`;
          matches.push({
            id,
            data:
              S.eM[id] || {
                t1: 'Por definir',
                t2: 'Por definir',
                date: r.dates,
                g1: '',
                g2: '',
                round: r.id,
              },
          });
        }
        const done = matches.filter((m) => m.data.g1 !== '').length;
        const mult =
          r.id === 'r32' || r.id === 'r16'
            ? 2
            : r.id === 'qf'
            ? 3
            : r.id === 'sf'
            ? 4
            : r.id === 'fin'
            ? 5
            : 1;

        return (
          <div key={r.id}>
            <div className="flex items-center justify-between my-3.5 mx-1">
              <span className="font-display text-lg tracking-wider text-[var(--gold)]">
                {r.name}
                {mult > 1 && (
                  <span
                    className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: 'rgba(245,200,66,.1)',
                      border: '1px solid rgba(245,200,66,.3)',
                      color: 'var(--gold)',
                    }}
                  >
                    ×{mult}
                  </span>
                )}
              </span>
              <span
                className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                style={{
                  background: 'var(--card-panel)',
                  border: '1px solid var(--edge)',
                  color: 'var(--muted-ink)',
                }}
              >
                {r.dates} · {done}/{r.count}
              </span>
            </div>
            {matches.map((m) => (
              <MatchCard key={m.id} id={m.id} m={m.data} isElim />
            ))}
          </div>
        );
      })}
    </div>
  );
}
