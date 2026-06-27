'use client';

import { useMemo, useState } from 'react';
import { useGame } from '@/hooks/useGame';
import { statsV2, calcPozo } from '@/lib/scoring';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function DashboardSection() {
  const S = useGame((s) => s.S);
  const isAdmin = useGame((s) => s.isAdmin);
  const setPozoAporte = useGame((s) => s.setPozoAporte);
  const setPozoMonto = useGame((s) => s.setPozoMonto);

  const [aporte, setAporte] = useState('');
  const [monto, setMonto] = useState('');

  const { list, pozo } = useMemo(() => {
    const list = (S.players || [])
      .map((p) => ({ name: p, ...statsV2(p, S, {}) }))
      .sort((a, b) => b.p - a.p);
    return { list, pozo: calcPozo(S) };
  }, [S]);

  const presets = [20, 50, 100, 500, 1000];

  return (
    <div className="pt-1 pb-6">
      <SectionTitle>🏦 Pozo del Torneo</SectionTitle>

      {/* Hero */}
      <div
        className="rounded-2xl p-5 mb-4 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg,rgba(245,200,66,.12),rgba(124,92,255,.10))',
          border: '1px solid rgba(245,200,66,.25)',
        }}
      >
        <span
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-7xl"
          style={{ opacity: 0.07 }}
        >
          🏆
        </span>
        <div className="font-display text-sm tracking-widest text-muted-ink mb-1">
          POZO TOTAL ACUMULADO
        </div>
        <div className="font-display text-5xl text-gold-metallic leading-none">
          {pozo.total > 0 ? `Bs ${pozo.total.toLocaleString()}` : '—'}
        </div>
        {S.players.length > 0 && (
          <div className="text-[11px] text-muted-ink mt-1.5">
            {S.players.length} participantes
            {(S.pozo?.aporte || 0) > 0 ? ` · Bs ${(S.pozo.aporte || 0).toLocaleString()} por persona` : ''}
          </div>
        )}

        {/* Prize splits */}
        <div className="grid grid-cols-3 gap-2.5 mt-3.5">
          <PrizeSplit medal="🥇" pct="50%" amt={pozo.p1} label="1er Lugar" name={list[0]?.name} color="gold" />
          <PrizeSplit medal="🥈" pct="30%" amt={pozo.p2} label="2do Lugar" name={list[1]?.name} color="silver" />
          <PrizeSplit medal="🥉" pct="20%" amt={pozo.p3} label="3er Lugar" name={list[2]?.name} color="bronze" />
        </div>
      </div>

      {/* Admin config */}
      {isAdmin ? (
        <div
          className="rounded-2xl p-4 mb-3"
          style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
        >
          <div className="flex items-center gap-2 mb-2.5">
            <span className="font-display text-base tracking-wide text-[var(--gold)]">
              ⚙️ Configurar pozo
            </span>
            <span
              className="text-[10px] font-bold px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(245,200,66,.15)',
                border: '1px solid rgba(245,200,66,.35)',
                color: 'var(--gold)',
              }}
            >
              ADMIN
            </span>
          </div>
          <div className="text-xs text-muted-ink mb-2.5">
            Aporte × jugadores = pozo total.
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {presets.map((v) => (
              <button
                key={v}
                onClick={() => setPozoAporte(v)}
                className="text-xs font-bold px-3 py-1.5 rounded-full transition hover:brightness-125"
                style={{
                  background: 'rgba(245,200,66,.1)',
                  border: '1px solid rgba(245,200,66,.25)',
                  color: 'var(--gold)',
                }}
              >
                Bs {v.toLocaleString()}
              </button>
            ))}
          </div>

          <div className="flex gap-2 items-center mb-3">
            <Input
              type="number"
              placeholder="Aporte por persona..."
              min={0}
              value={aporte}
              onChange={(e) => setAporte(e.target.value)}
              className="font-bold"
            />
            <Button
              onClick={() => {
                setPozoAporte(parseFloat(aporte || '0'));
                setAporte('');
              }}
              style={{
                background: 'linear-gradient(135deg, #f5c842, #c9902a)',
                color: '#1a0e00',
              }}
            >
              Aplicar
            </Button>
          </div>

          <div className="text-xs text-muted-ink mb-2">O monto total fijo:</div>
          <div className="flex gap-2 items-center">
            <Input
              type="number"
              placeholder="Monto total..."
              min={0}
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              className="font-bold"
            />
            <Button
              onClick={() => {
                setPozoMonto(parseFloat(monto || '0'));
                setMonto('');
              }}
              style={{
                background: 'linear-gradient(135deg, #f5c842, #c9902a)',
                color: '#1a0e00',
              }}
            >
              Aplicar
            </Button>
          </div>
        </div>
      ) : (
        <div
          className="rounded-lg p-3 mb-3 text-xs"
          style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)', color: 'var(--muted-ink)' }}
        >
          El monto del pozo es configurado por el organizador.
        </div>
      )}

      {/* Prize table */}
      {list.length > 0 && pozo.total > 0 && (
        <>
          <SectionTitle>💰 Tabla de premios</SectionTitle>
          <div className="overflow-x-auto scroll-slim">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <Th>Pos</Th>
                  <Th>Jugador</Th>
                  <Th right>Pts</Th>
                  <Th right>Premio</Th>
                  <Th right>% Pozo</Th>
                </tr>
              </thead>
              <tbody>
                {list.map((s, i) => {
                  const prize = i === 0 ? pozo.p1 : i === 1 ? pozo.p2 : i === 2 ? pozo.p3 : 0;
                  return (
                    <tr key={s.name} className="hover:bg-white/[0.02]">
                      <Td>
                        <PosBadge n={i + 1} cls={i < 3 ? `pos-${i + 1}` : ''} />
                      </Td>
                      <Td>
                        <span className="font-bold">{s.name}</span>
                      </Td>
                      <Td right>
                        <span className="font-display text-lg text-[var(--gold-2)]">{s.p}</span>
                      </Td>
                      <Td right>
                        <span style={{ color: prize > 0 ? 'var(--gold)' : 'var(--muted-ink)', fontWeight: 700 }}>
                          {prize > 0 ? `Bs ${prize.toLocaleString()}` : '—'}
                        </span>
                      </Td>
                      <Td right>
                        <span style={{ color: 'var(--muted-ink)' }}>
                          {i === 0 ? '50%' : i === 1 ? '30%' : i === 2 ? '20%' : '—'}
                        </span>
                      </Td>
                    </tr>
                  );
                })}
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

function PrizeSplit({
  medal,
  pct,
  amt,
  label,
  name,
  color,
}: {
  medal: string;
  pct: string;
  amt: number;
  label: string;
  name?: string;
  color: 'gold' | 'silver' | 'bronze';
}) {
  const border =
    color === 'gold'
      ? 'rgba(245,200,66,.3)'
      : color === 'silver'
      ? 'rgba(154,176,200,.2)'
      : 'rgba(196,122,58,.2)';
  return (
    <div
      className="rounded-xl p-3 text-center"
      style={{ background: 'rgba(0,0,0,.25)', border: `1px solid ${border}` }}
    >
      <div className="text-xl mb-1">{medal}</div>
      <div className="font-display text-2xl text-foreground">{pct}</div>
      <div className="text-[13px] font-bold text-[var(--gold)] my-0.5">
        {amt > 0 ? `Bs ${amt.toLocaleString()}` : '—'}
      </div>
      <div className="text-[10px] text-muted-ink">{label}</div>
      {name && <div className="text-[11px] font-bold text-foreground mt-1">{name}</div>}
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
