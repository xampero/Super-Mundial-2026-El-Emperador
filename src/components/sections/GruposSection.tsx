'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { GM, GROUPS } from '@/data/tournament';
import { MatchCard } from '@/components/MatchCard';
import { NextMatchHero } from '@/components/NextMatchHero';
import { groupByDateSmart, relativeDayLabel, isUpcoming } from '@/lib/dates';

type View = 'fecha' | 'grupo';

/**
 * GruposSection — the main "Partidos" tab.
 *
 * KEY FEATURE (requested by the user): matches are ordered so the NEXT matches
 * to bet on appear FIRST. No more scrolling to the bottom of the page.
 *
 * Two views:
 *   - "Por Fecha": all group matches, sorted smartly (upcoming first), grouped by date.
 *   - "Por Grupo": classic group-by-group view.
 */
export function GruposSection() {
  const [view, setView] = useState<View>('fecha');
  const [activeGrp, setActiveGrp] = useState<string>('A');
  const S = useGame((s) => s.S);

  // Build the full list of group matches with their live data.
  const allMatches = useMemo(() => {
    const out: { id: string; g: string; date: string; t1: string; t2: string; data: any }[] = [];
    Object.keys(GM).forEach((g) => {
      GM[g].forEach((m, i) => {
        const id = `g_${g}_${i}`;
        const data = S.gM[id] || { t1: m[1], t2: m[2], date: m[0], g1: '', g2: '' };
        out.push({ id, g, date: m[0], t1: m[1], t2: m[2], data });
      });
    });
    return out;
  }, [S.gM]);

  // Smart date grouping (upcoming first, then past most-recent first).
  const dateGroups = useMemo(() => groupByDateSmart(allMatches), [allMatches]);

  return (
    <div className="pt-1 pb-6">
      {/* Countdown hero — only on "Por Fecha" view */}
      {view === 'fecha' && <NextMatchHero />}

      {/* View switcher */}
      <div
        className="flex gap-1.5 mb-3 rounded-xl p-1 max-w-md"
        style={{ background: 'rgba(0,0,0,.3)' }}
      >
        <button
          onClick={() => setView('fecha')}
          className="flex-1 rounded-lg py-2 text-xs font-bold transition"
          style={
            view === 'fecha'
              ? { background: 'rgba(0,220,255,.2)', color: 'var(--neon)' }
              : { color: 'var(--muted-ink)' }
          }
        >
          📅 Por Fecha (próximos primero)
        </button>
        <button
          onClick={() => setView('grupo')}
          className="flex-1 rounded-lg py-2 text-xs font-bold transition"
          style={
            view === 'grupo'
              ? { background: 'rgba(0,220,255,.2)', color: 'var(--neon)' }
              : { color: 'var(--muted-ink)' }
          }
        >
          🌍 Por Grupo
        </button>
      </div>

      {view === 'fecha' ? (
        <>
          {/* Helper banner explaining the new ordering */}
          <div
            className="rounded-lg px-4 py-2.5 mb-3 text-xs flex items-center gap-2"
            style={{
              background: 'rgba(0,255,157,.06)',
              border: '1px solid rgba(0,255,157,.2)',
              color: 'var(--pitch-green)',
            }}
          >
            <span className="text-base">⏰</span>
            <span>
              Los partidos se ordenan automáticamente: <strong>los próximos a jugarse aparecen primero</strong>. Los pasados quedan al final por si quieres repasar resultados.
            </span>
          </div>

          {dateGroups.map((grp, gi) => {
            const doneCount = grp.matches.filter((m) => m.data.g1 !== '').length;
            const upcoming = isUpcoming(grp.date);
            return (
              <motion.div
                key={grp.date}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(gi * 0.04, 0.4) }}
              >
                <div className="flex items-center justify-between my-3 mx-1">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-display text-xl tracking-wider"
                      style={{ color: upcoming ? 'var(--pitch-green)' : 'var(--gold)' }}
                    >
                      📅 {grp.date}
                    </span>
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: upcoming ? 'rgba(0,255,157,.1)' : 'rgba(0,0,0,.3)',
                        color: upcoming ? 'var(--pitch-green)' : 'var(--muted-ink)',
                      }}
                    >
                      {relativeDayLabel(grp.date)}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{
                      background: 'var(--card-panel)',
                      border: '1px solid var(--edge)',
                      color: 'var(--muted-ink)',
                    }}
                  >
                    {doneCount}/{grp.matches.length} jugados
                  </span>
                </div>
                {grp.matches.map((m) => (
                  <div key={m.id} className="relative">
                    <MatchCard id={m.id} m={m.data} groupBadge={`Grupo ${m.g}`} />
                  </div>
                ))}
              </motion.div>
            );
          })}
        </>
      ) : (
        <>
          {/* Group tabs */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {Object.keys(GM).map((g) => (
              <button
                key={g}
                onClick={() => setActiveGrp(g)}
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition"
                style={
                  g === activeGrp
                    ? {
                        background: 'rgba(0,220,255,.15)',
                        color: 'var(--neon)',
                        border: '1px solid rgba(0,220,255,.35)',
                      }
                    : {
                        background: 'transparent',
                        color: 'var(--muted-ink)',
                        border: '1px solid var(--edge)',
                      }
                }
              >
                Grupo {g}
              </button>
            ))}
          </div>

          {/* Teams in this group */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {(GROUPS[activeGrp] || []).map((t) => (
              <span
                key={t}
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(0,220,255,.06)',
                  border: '1px solid rgba(0,220,255,.15)',
                  color: 'var(--muted-ink)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Matches for this group */}
          {GM[activeGrp].map((m, i) => {
            const id = `g_${activeGrp}_${i}`;
            const data = S.gM[id] || { t1: m[1], t2: m[2], date: m[0], g1: '', g2: '' };
            return <MatchCard key={id} id={id} m={data} />;
          })}
        </>
      )}
    </div>
  );
}
