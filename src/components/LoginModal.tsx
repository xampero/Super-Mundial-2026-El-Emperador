'use client';

import { useState } from 'react';
import Image from 'next/image';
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
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'rgba(0,0,0,.88)', backdropFilter: 'blur(12px)' }}
    >
      {/* Trophy background image */}
      <div className="absolute inset-0 pointer-events-none opacity-25 flex items-center justify-center">
        <Image
          src="/trophy-hero.png"
          alt=""
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          priority
        />
      </div>

      <div
        className="relative w-full max-w-[380px] rounded-[20px] p-7 text-center"
        style={{
          background: 'rgba(8,15,28,.95)',
          border: '1px solid var(--edge)',
          boxShadow: '0 8px 40px rgba(0,0,0,.6)',
        }}
      >
        {/* Trophy logo at top */}
        <div className="flex justify-center mb-3">
          <Image
            src="/trophy-hero.png"
            alt="Trofeo Mundial 2026"
            width={90}
            height={90}
            className="rounded-full"
            style={{ border: '2px solid rgba(245,200,66,.4)', boxShadow: '0 0 24px rgba(245,200,66,.25)' }}
            priority
          />
        </div>
        <h2 className="font-display text-3xl tracking-wider text-gold-metallic mb-2">
          Super Mundial 2026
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
              Ingresa tu nombre para guardar tus predicciones sincronizadas con todos.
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
              Si ya participaste, ingresa el mismo nombre.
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
