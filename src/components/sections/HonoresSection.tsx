'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { computeHonores } from '@/lib/honores';
import { statsV2 } from '@/lib/scoring';

/**
 * HonoresSection — the funny "certificates of honor" grid.
 * Each honor card opens a printable certificate modal.
 */
export function HonoresSection() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const openCert = useGame((s) => s.openCert);

  const honores = useMemo(() => computeHonores(S, PREDS), [S, PREDS]);

  const list = useMemo(() => {
    return (S.players || [])
      .map((p) => ({ name: p, ...statsV2(p, S, PREDS) }))
      .sort((a, b) => b.p - a.p);
  }, [S, PREDS]);

  const clsColor: Record<string, string> = {
    'honor-sniper': 'linear-gradient(90deg,var(--pitch-green),#00d46a)',
    'honor-racha': 'linear-gradient(90deg,var(--fire),#ff9f58)',
    'honor-goleador': 'linear-gradient(90deg,var(--neon),var(--violet))',
    'honor-consistente': 'linear-gradient(90deg,var(--gold),var(--gold-2))',
    'honor-predictor': 'linear-gradient(90deg,var(--violet),#b080ff)',
    'honor-ironico': 'linear-gradient(90deg,#ff6b9d,var(--fire))',
  };

  return (
    <div className="pt-1 pb-6">
      <SectionTitle>🏅 Premios & Honores</SectionTitle>
      <div className="text-xs text-muted-ink mb-3.5">
        Hacé click en "Ver certificado" para el diploma de cada ganador. Los honores en rojo son los más rascas 👀.
      </div>

      {/* Honors grid */}
      <div
        className="grid gap-2.5 mb-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}
      >
        {honores.map((h, hi) => {
          const hasWinner = !!h.winner;
          const isFunny = (h as any).funny;
          return (
            <motion.div
              key={h.key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: Math.min(hi * 0.04, 0.4) }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="rounded-2xl p-3.5 text-center relative overflow-hidden cursor-default"
              style={{
                background: 'var(--card-panel)',
                border: `1px solid ${isFunny ? 'rgba(255,79,106,.25)' : 'var(--edge)'}`,
              }}
            >
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ background: clsColor[h.cls] || 'var(--edge)' }}
              />
              <div className="text-3xl mb-2">{h.emoji}</div>
              <div
                className="font-display text-sm tracking-wider mb-1"
                style={{ color: isFunny ? 'var(--fire)' : 'var(--foreground)' }}
              >
                {h.title}
              </div>
              <div className="text-xs font-bold mb-1.5" style={{ color: 'var(--gold)' }}>
                {hasWinner ? h.winner : 'Sin datos aún'}
              </div>
              <div
                className="text-[10px] leading-snug"
                style={{ color: hasWinner ? 'var(--muted-ink)' : 'rgba(106,138,173,.4)', fontStyle: hasWinner ? 'normal' : 'italic' }}
              >
                {h.desc}
              </div>
              {hasWinner && (
                <button
                  onClick={() => openCert(h.key)}
                  className="mt-2.5 text-[11px] font-bold rounded-lg px-2.5 py-1 transition hover:brightness-125"
                  style={{
                    background: isFunny ? 'rgba(255,79,106,.1)' : 'rgba(0,220,255,.1)',
                    border: `1px solid ${isFunny ? 'rgba(255,79,106,.35)' : 'rgba(0,220,255,.35)'}`,
                    color: isFunny ? 'var(--fire)' : 'var(--neon)',
                  }}
                >
                  📜 Ver certificado
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Full stats table */}
      {list.length > 0 && (
        <>
          <SectionTitle>📊 Estadísticas completas</SectionTitle>
          <div className="overflow-x-auto scroll-slim">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <Th>Jugador</Th>
                  <Th right>Pts</Th>
                  <Th right>Exactos 🎯</Th>
                  <Th right>Ganados</Th>
                  <Th right>Fallidos</Th>
                  <Th right>% Exactos</Th>
                  <Th right>Racha</Th>
                  <Th right>Pred hechas</Th>
                </tr>
              </thead>
              <tbody>
                {list.map((s, i) => (
                  <tr key={s.name} className="hover:bg-white/[0.02]">
                    <Td>
                      <PosBadge n={i + 1} cls={i < 3 ? `pos-${i + 1}` : ''} />
                      <strong className="ml-1.5">{s.name}</strong>
                    </Td>
                    <Td right>
                      <span className="font-display text-lg text-[var(--gold-2)]">{s.p}</span>
                    </Td>
                    <Td right>
                      <span style={{ color: 'var(--pitch-green)' }}>{s.ex}</span>
                    </Td>
                    <Td right>
                      <span style={{ color: 'var(--neon)' }}>{s.w}</span>
                    </Td>
                    <Td right>
                      <span style={{ color: 'var(--fire)' }}>{s.zeros}</span>
                    </Td>
                    <Td right>
                      <span style={{ color: 'var(--muted-ink)' }}>{s.pct}%</span>
                    </Td>
                    <Td right>
                      <span style={{ color: s.consec >= 3 ? 'var(--fire)' : 'var(--muted-ink)' }}>
                        {s.consec >= 3 ? '🔥 ' : ''}
                        {s.consec}
                      </span>
                    </Td>
                    <Td right>
                      <span style={{ color: 'var(--muted-ink)' }}>{s.played}</span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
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
