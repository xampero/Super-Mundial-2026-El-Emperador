'use client';

import { useState, useMemo } from 'react';
import { useGame } from '@/hooks/useGame';
import { statsV2 } from '@/lib/scoring';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function PlayersSection() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const myName = useGame((s) => s.myName);
  const isAdmin = useGame((s) => s.isAdmin);
  const addPlayer = useGame((s) => s.addPlayer);
  const removePlayer = useGame((s) => s.removePlayer);

  const [pname, setPname] = useState('');

  const list = useMemo(
    () => (S.players || []).map((p) => ({ name: p, ...statsV2(p, S, PREDS) })),
    [S, PREDS]
  );

  return (
    <div className="pt-1 pb-6">
      <SectionTitle>Jugadores</SectionTitle>

      {isAdmin ? (
        <div
          className="rounded-xl p-3 mb-3"
          style={{
            background: 'rgba(245,200,66,.05)',
            border: '1px solid rgba(245,200,66,.2)',
          }}
        >
          <div className="text-[11px] text-[rgba(245,200,66,.7)] mb-2 font-semibold">
            👑 ADMIN — Podés agregar y quitar jugadores
          </div>
          <div className="flex gap-2 flex-wrap">
            <Input
              type="text"
              placeholder="Nombre del jugador..."
              maxLength={20}
              value={pname}
              onChange={(e) => setPname(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  addPlayer(pname);
                  setPname('');
                }
              }}
              className="flex-1 min-w-[200px]"
            />
            <Button
              onClick={() => {
                addPlayer(pname);
                setPname('');
              }}
              style={{ background: 'linear-gradient(135deg, var(--neon), var(--violet))', color: '#fff' }}
            >
              + Agregar
            </Button>
          </div>
        </div>
      ) : (
        <div
          className="rounded-lg p-3 mb-3 text-xs"
          style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)', color: 'var(--muted-ink)' }}
        >
          Estás jugando como <strong style={{ color: 'var(--neon)' }}>{myName || '?'}</strong>. Entrás automáticamente al completar tu primer predicción.
        </div>
      )}

      {!list.length ? (
        <div className="text-center py-6 text-muted-ink text-sm">Sin participantes aún</div>
      ) : (
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}
        >
          {list.map((s) => {
            const isMe = s.name === myName;
            return (
              <div
                key={s.name}
                className="rounded-xl p-3 text-center transition hover:-translate-y-0.5"
                style={{
                  background: isMe ? 'rgba(0,220,255,.05)' : 'var(--card-panel)',
                  border: `1px solid ${isMe ? 'rgba(0,220,255,.4)' : 'var(--edge)'}`,
                }}
              >
                <div className="text-sm font-bold text-foreground mb-1.5">
                  {s.name}
                  {isMe && <span className="text-[10px] text-[var(--neon)] ml-1">(vos)</span>}
                </div>
                <div className="text-[11px] text-muted-ink mb-2">
                  {s.p} pts · {s.ex} exactos
                </div>
                {isAdmin && (
                  <button
                    onClick={() => removePlayer(s.name)}
                    className="text-[11px] font-bold rounded-lg px-2.5 py-1 transition hover:brightness-125"
                    style={{
                      background: 'rgba(255,79,106,.1)',
                      border: '1px solid rgba(255,79,106,.4)',
                      color: 'var(--fire)',
                    }}
                  >
                    ✕ Quitar
                  </button>
                )}
              </div>
            );
          })}
        </div>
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
