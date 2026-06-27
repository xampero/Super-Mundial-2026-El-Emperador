'use client';

import { motion } from 'framer-motion';

export type TabKey =
  | 'ranking'
  | 'dashboard'
  | 'honores'
  | 'players'
  | 'grupos'
  | 'elim'
  | 'rules'
  | 'equipos'
  | 'auditoria';

const TABS: { key: TabKey; label: string; icon: string }[] = [
  { key: 'grupos', label: 'Partidos', icon: '🗓️' },
  { key: 'ranking', label: 'Tabla', icon: '📊' },
  { key: 'dashboard', label: 'Pozo', icon: '🏦' },
  { key: 'honores', label: 'Honores', icon: '🏅' },
  { key: 'players', label: 'Jugadores', icon: '👥' },
  { key: 'elim', label: 'Eliminatorias', icon: '🔥' },
  { key: 'rules', label: 'Reglas', icon: '📋' },
  { key: 'equipos', label: 'Equipos', icon: '📈' },
  { key: 'auditoria', label: 'Auditoría', icon: '🔍' },
];

export function TabsNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  return (
    <nav
      className="sticky top-[57px] z-[199] flex gap-0 overflow-x-auto scroll-slim"
      style={{
        background: 'rgba(4,8,14,.92)',
        backdropFilter: 'blur(15px)',
        borderBottom: '1px solid var(--edge)',
      }}
    >
      <div className="flex w-full mx-auto max-w-[1100px]">
        {TABS.map((t) => {
          const on = active === t.key;
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className="relative whitespace-nowrap px-4 py-3 text-xs font-semibold tracking-wide transition-colors hover:text-foreground"
              style={{
                color: on ? 'var(--neon)' : 'var(--muted-ink)',
              }}
            >
              <span className="mr-1">{t.icon}</span>
              {t.label}
              {/* Animated underline indicator */}
              {on && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute left-0 right-0 bottom-0 rounded-t-full"
                  style={{
                    height: 3,
                    background: 'linear-gradient(90deg, var(--neon), var(--violet))',
                    boxShadow: '0 0 12px rgba(0,220,255,.5)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
