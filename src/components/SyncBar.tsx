'use client';

import { useGame } from '@/hooks/useGame';

export function SyncBar() {
  const sync = useGame((s) => s.sync);
  const msg = useGame((s) => s.syncMsg);

  const bg =
    sync === 'ok'
      ? 'rgba(0,255,157,.08)'
      : sync === 'err'
      ? 'rgba(255,79,106,.08)'
      : 'rgba(0,220,255,.06)';
  const border =
    sync === 'ok'
      ? '1px solid rgba(0,255,157,.2)'
      : sync === 'err'
      ? '1px solid rgba(255,79,106,.2)'
      : '1px solid rgba(0,220,255,.15)';
  const color = sync === 'ok' ? 'var(--pitch-green)' : sync === 'err' ? 'var(--fire)' : 'var(--neon)';

  return (
    <div
      className="flex items-center gap-2 px-4 py-1.5 text-[11px] font-bold tracking-wide transition-all"
      style={{ background: bg, borderBottom: border, color }}
    >
      <span
        className="inline-block rounded-full"
        style={{
          width: 7,
          height: 7,
          background: color,
          boxShadow: sync === 'ok' ? `0 0 6px ${color}` : 'none',
          animation: sync === 'loading' ? 'pulse-dot 0.8s infinite' : 'none',
        }}
      />
      <span>{msg}</span>
    </div>
  );
}
