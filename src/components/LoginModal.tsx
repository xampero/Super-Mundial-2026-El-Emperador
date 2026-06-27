'use client';

import { useState } from 'react';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function LoginModal() {
  const open = useGame((s) => s.loginOpen);
  const setMyName = useGame((s) => s.setMyName);
  const loginAdmin = useGame((s) => s.loginAdmin);

  const [tab, setTab] = useState<'player' | 'admin'>('player');
  const [name, setName] = useState('');
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,.88)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="w-full max-w-[380px] rounded-[20px] p-7 text-center"
        style={{ background: '#080f1c', border: '1px solid var(--edge)' }}
      >
        <h2 className="font-display text-3xl tracking-wider text-gold-metallic mb-2">
          ⚽ Super Mundial 2026
        </h2>
        <p className="text-xs text-muted-ink mb-5">— El Emperador —</p>

        {/* Tabs */}
        <div className="flex gap-1.5 mb-5 rounded-xl p-1" style={{ background: 'rgba(0,0,0,.3)' }}>
          <button
            onClick={() => setTab('player')}
            className="flex-1 rounded-lg py-2 text-xs font-bold transition"
            style={
              tab === 'player'
                ? { background: 'rgba(0,220,255,.2)', color: 'var(--neon)' }
                : { color: 'var(--muted-ink)' }
            }
          >
            👤 Soy jugador
          </button>
          <button
            onClick={() => setTab('admin')}
            className="flex-1 rounded-lg py-2 text-xs font-bold transition"
            style={
              tab === 'admin'
                ? { background: 'rgba(245,200,66,.15)', color: 'var(--gold)' }
                : { color: 'var(--muted-ink)' }
            }
          >
            👑 Soy admin
          </button>
        </div>

        {tab === 'player' ? (
          <div>
            <p className="text-[13px] text-muted-ink mb-4 leading-relaxed">
              Ingresá tu nombre para guardar tus predicciones sincronizadas con todos.
            </p>
            <Input
              type="text"
              placeholder="Tu nombre..."
              maxLength={20}
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setMyName(name);
              }}
              className="mb-3 text-center font-bold"
            />
            <Button
              className="w-full"
              onClick={() => setMyName(name)}
              style={{
                background: 'linear-gradient(135deg, var(--neon), var(--violet))',
                color: '#fff',
              }}
            >
              Entrar al JUEGO →
            </Button>
            <div className="mt-2.5 text-[10px] text-muted-ink">
              Si ya participaste, ingresá el mismo nombre.
            </div>
          </div>
        ) : (
          <div>
            <p className="text-[13px] text-muted-ink mb-4">
              Acceso exclusivo para el organizador del Juego
            </p>
            <Input
              type="text"
              placeholder="Usuario admin..."
              maxLength={30}
              autoComplete="off"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="mb-2"
            />
            <Input
              type="password"
              placeholder="Contraseña..."
              maxLength={50}
              autoComplete="off"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const ok = loginAdmin(user, pass);
                  if (!ok) setErr(true);
                }
              }}
              className="mb-1"
            />
            {err && (
              <div className="text-[11px] text-[var(--fire)] mt-1.5">
                ❌ Usuario o contraseña incorrectos
              </div>
            )}
            <Button
              className="w-full mt-2.5"
              onClick={() => {
                const ok = loginAdmin(user, pass);
                if (!ok) {
                  setErr(true);
                  setPass('');
                }
              }}
              style={{
                background: 'linear-gradient(135deg, #f5c842, #c9902a)',
                color: '#1a0e00',
              }}
            >
              Entrar como Admin 👑
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
