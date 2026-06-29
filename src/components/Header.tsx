'use client';

import Image from 'next/image';
import { useGame } from '@/hooks/useGame';
import { TOURNAMENT_INFO } from '@/data/tournament';
import { calcPozo } from '@/lib/scoring';

export function Header() {
  const myName = useGame((s) => s.myName);
  const isAdmin = useGame((s) => s.isAdmin);
  const S = useGame((s) => s.S);
  const logout = useGame((s) => s.logout);
  const resetTournament = useGame((s) => s.resetTournament);

  const allM = { ...(S.gM || {}), ...(S.eM || {}) };
  const played = Object.values(allM).filter((m) => m.g1 !== '').length;
  const pozo = calcPozo(S);

  return (
    <header
      className="sticky top-0 z-[200] flex items-center gap-3.5 px-5 py-3"
      style={{
        background: 'rgba(4,8,14,.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--edge)',
      }}
    >
      <div className="flex items-center gap-3">
        <Image
          src="/world-cup-logo.png"
          alt="Mundial 2026"
          width={40}
          height={40}
          className="rounded-lg flex-shrink-0 hidden sm:block"
          style={{ border: '1px solid rgba(245,200,66,.3)' }}
        />
        <div>
          <div className="font-display text-2xl md:text-3xl tracking-wider text-neon-metallic leading-none">
            {TOURNAMENT_INFO.name}
          </div>
          <div className="text-[11px] text-muted-ink mt-0.5">
            {S.players.length} jugadores · {played} partidos jugados · Pozo:{' '}
            {pozo.total > 0 ? `Bs ${pozo.total.toLocaleString()}` : 'sin configurar'}
          </div>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={() => {
            if (confirm('¿Cambiar de usuario?')) logout();
          }}
          className="text-xs font-bold rounded-full px-3 py-1.5 transition hover:brightness-125"
          style={{
            color: 'var(--neon)',
            background: 'rgba(0,220,255,.1)',
            border: '1px solid rgba(0,220,255,.25)',
          }}
        >
          {isAdmin ? '👑 ' : '👤 '}
          {myName || '...'}
        </button>
        {isAdmin && (
          <button
            onClick={() => resetTournament()}
            className="text-xs font-bold rounded-lg px-3.5 py-2 transition"
            style={{
              background: 'rgba(255,79,106,.12)',
              border: '1px solid rgba(255,79,106,.4)',
              color: 'var(--fire)',
            }}
          >
            🔄 Reiniciar
          </button>
        )}
      </div>
    </header>
  );
}
