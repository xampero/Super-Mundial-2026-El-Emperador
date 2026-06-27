'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { statsV2, calcPozo } from '@/lib/scoring';

/**
 * RankingSection — "Tabla" tab.
 * KPI grid + FIFA-style podium + full ranking table.
 */
export function RankingSection() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const myName = useGame((s) => s.myName);

  const data = useMemo(() => {
    const list = (S.players || [])
      .map((p) => ({ name: p, ...statsV2(p, S, PREDS) }))
      .sort((a, b) => b.p - a.p);
    const max = list[0]?.p || 1;
    const pozo = calcPozo(S);
    const allM: Record<string, any> = { ...(S.gM || {}), ...(S.eM || {}) };
    const played = Object.values(allM).filter((m) => m.g1 !== '').length;
    const totalExact = Object.entries(allM).reduce((acc, [mid, m]) => {
      if (m.g1 === '') return acc;
      return (
        acc +
        (S.players || []).filter((p) => {
          const pred = (PREDS[p] || {})[mid];
          return pred && +pred.g1 === +m.g1 && +pred.g2 === +m.g2;
        }).length
      );
    }, 0);
    const totalPreds = Object.entries(allM).reduce((acc, [mid, m]) => {
      if (m.g1 === '') return acc;
      return acc + (S.players || []).filter((p) => (PREDS[p] || {})[mid]).length;
    }, 0);
    return { list, max, pozo, played, totalExact, totalPreds };
  }, [S, PREDS]);

  if (!S.players.length) {
    return (
      <div className="text-center py-10 text-muted-ink text-sm">
        Agrega jugadores en "Jugadores" para ver la tabla 👥
      </div>
    );
  }

  const { list, max, pozo, played, totalExact, totalPreds } = data;
  const medals = ['🥇', '🥈', '🥉'];
  const podStyles = ['fut-card-gold', 'fut-card-silver', 'fut-card-bronze'];
  const prizeAmts = [pozo.p1, pozo.p2, pozo.p3];

  return (
    <div className="pt-1 pb-6">
      {/* KPI grid */}
      <div
        className="grid gap-2.5 mb-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}
      >
        <Kpi value={list[0]?.name?.split(' ')[0] || '—'} label="Líder actual" sub={`${list[0]?.p || 0} puntos`} color="gold" />
        <Kpi value={String(totalExact)} label="Exactos totales" sub="entre todos" color="green" />
        <Kpi value={String(played)} label="Partidos jugados" sub="de 104 totales" color="neon" />
        <Kpi value={String(S.players.length)} label="Participantes" sub={`${totalPreds} predicciones`} color="violet" />
        <Kpi value={pozo.total > 0 ? `Bs ${pozo.total.toLocaleString()}` : '—'} label="Pozo total" sub={pozo.total > 0 ? `1ro: Bs ${pozo.p1.toLocaleString()}` : 'Sin monto'} color="gold" />
        <Kpi value={list[list.length - 1]?.name?.split(' ')[0] || '—'} label="Último lugar 😅" sub={`${list[list.length - 1]?.p || 0} puntos`} color="fire" />
      </div>

      {/* Podium */}
      <SectionTitle>🏆 Podio</SectionTitle>
      <div
        className="grid gap-2.5 mb-4"
        style={{ gridTemplateColumns: list.length >= 3 ? 'repeat(3,1fr)' : `repeat(${list.length},1fr)` }}
      >
        {list.slice(0, 3).map((s, i) => {
          const pct = Math.round((s.p / max) * 100);
          const prize = prizeAmts[i] > 0 ? `Bs${prizeAmts[i].toLocaleString()}` : '';
          // Podium order: 2nd, 1st, 3rd (so the winner is in the middle, tallest)
          const visualOrder = [1, 0, 2];
          const isCenter = i === 0;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
              className={`rounded-2xl p-4 text-center relative overflow-hidden ${podStyles[i] || ''}`}
              style={{
                order: visualOrder[i],
                transform: isCenter ? 'translateY(-6px) scale(1.02)' : undefined,
                zIndex: isCenter ? 2 : 1,
              }}
            >
              <div className="text-2xl mb-1.5">{medals[i] || '🏅'}</div>
              <div className="text-sm font-bold text-foreground mb-1 truncate">{s.name}</div>
              <div className="font-display text-4xl text-gold-metallic leading-none">{s.p}</div>
              <div className="text-[10px] text-muted-ink mb-2">puntos</div>
              {prize && (
                <div
                  className="font-display text-base px-2.5 py-1 inline-block mb-2"
                  style={{
                    color: 'var(--gold)',
                    background: 'rgba(245,200,66,.1)',
                    border: '1px solid rgba(245,200,66,.2)',
                    borderRadius: 8,
                  }}
                >
                  {prize}
                </div>
              )}
              <div className="flex justify-center gap-2.5 pt-2 border-t border-[var(--edge)]">
                <PodStat n={s.ex} label="exactos" />
                <PodStat n={s.w} label="ganados" />
                <PodStat n={s.consec} label="racha" />
              </div>
              <div className="mt-2 h-1 rounded-full" style={{ background: 'rgba(30,58,95,.8)' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    background: i === 0 ? 'linear-gradient(90deg,var(--gold),var(--gold-2))' : 'linear-gradient(90deg,var(--neon),var(--violet))',
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full table */}
      <div className="overflow-x-auto scroll-slim">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <Th>Pos</Th>
              <Th>Jugador</Th>
              <Th right>Pts</Th>
              <Th right>Exactos</Th>
              <Th right>Ganados</Th>
              <Th right>Racha</Th>
              <Th right>%Eft</Th>
              <Th>Progreso</Th>
            </tr>
          </thead>
          <tbody>
            {list.map((s, i) => {
              const pct = Math.round((s.p / max) * 100);
              const posClass =
                i === 0 ? 'pos-1' : i === 1 ? 'pos-2' : i === 2 ? 'pos-3' : '';
              const prize = prizeAmts[i] > 0 ? `Bs${prizeAmts[i].toLocaleString()}` : '';
              const isMe = s.name === myName;
              return (
                <tr
                  key={s.name}
                  className="hover:bg-white/[0.02] transition-colors"
                  style={
                    isMe
                      ? {
                          background: 'rgba(0,220,255,.06)',
                          boxShadow: 'inset 3px 0 0 var(--neon)',
                        }
                      : undefined
                  }
                >
                  <Td>
                    <PosBadge n={i + 1} cls={posClass} />
                  </Td>
                  <Td>
                    <span className="font-bold" style={isMe ? { color: 'var(--neon)' } : undefined}>
                      {s.name}
                      {isMe && <span className="text-[10px] ml-1 text-[var(--neon)]">✏️ vos</span>}
                    </span>
                    {prize && (
                      <span
                        className="ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'rgba(245,200,66,.12)',
                          color: 'var(--gold)',
                          border: '1px solid rgba(245,200,66,.25)',
                        }}
                      >
                        {prize}
                      </span>
                    )}
                  </Td>
                  <Td right>
                    <span className="font-display text-lg text-[var(--gold-2)]">{s.p}</span>
                  </Td>
                  <Td right>
                    <span style={{ color: 'var(--pitch-green)' }}>{s.ex} 🎯</span>
                  </Td>
                  <Td right>
                    <span style={{ color: 'var(--muted-ink)' }}>{s.w}</span>
                  </Td>
                  <Td right>
                    <span style={{ color: s.consec >= 3 ? 'var(--fire)' : 'var(--muted-ink)' }}>
                      {s.consec >= 3 ? '🔥 ' : ''}
                      {s.consec}
                    </span>
                  </Td>
                  <Td right>
                    <span style={{ color: 'var(--muted-ink)' }}>{s.pct}%</span>
                  </Td>
                  <Td>
                    <div className="h-1.5 rounded-full min-w-[70px]" style={{ background: 'rgba(30,58,95,.8)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: i === 0 ? 'linear-gradient(90deg,var(--gold),var(--gold-2))' : 'linear-gradient(90deg,var(--neon),var(--violet))',
                        }}
                      />
                    </div>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-display text-xl tracking-wider text-[var(--gold)] mb-3.5">
      {children}
    </div>
  );
}

function Kpi({
  value,
  label,
  sub,
  color,
}: {
  value: string;
  label: string;
  sub: string;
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
      <div className="text-[11px] text-muted-ink mt-0.5">{sub}</div>
    </div>
  );
}

function PodStat({ n, label }: { n: number; label: string }) {
  return (
    <div className="text-center" style={{ color: 'var(--muted-ink)' }}>
      <span className="block text-sm font-bold text-foreground">{n}</span>
      <span className="text-[10px]">{label}</span>
    </div>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <th
      className="text-[10px] text-muted-ink font-bold uppercase tracking-wide py-2 px-2.5"
      style={{ textAlign: right ? 'right' : 'left', borderBottom: '1px solid var(--edge)' }}
    >
      {children}
    </th>
  );
}

function Td({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <td
      className="text-sm py-2 px-2.5"
      style={{ textAlign: right ? 'right' : 'left', borderBottom: '1px solid rgba(30,58,95,.3)' }}
    >
      {children}
    </td>
  );
}

function PosBadge({ n, cls }: { n: number; cls: string }) {
  const bg =
    cls === 'pos-1'
      ? 'var(--gold)'
      : cls === 'pos-2'
      ? 'var(--silver)'
      : cls === 'pos-3'
      ? 'var(--bronze)'
      : 'rgba(30,58,95,.6)';
  const col =
    cls === 'pos-1'
      ? '#1a0800'
      : cls === 'pos-2'
      ? '#0a1628'
      : cls === 'pos-3'
      ? '#0a0800'
      : 'var(--muted-ink)';
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-[11px] font-bold"
      style={{ width: 24, height: 24, background: bg, color: col }}
    >
      {n}
    </span>
  );
}
