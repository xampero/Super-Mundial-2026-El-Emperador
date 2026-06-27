'use client';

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
      className="sticky top-[57px] z-[199] flex gap-0 overflow-x-auto"
      style={{
        background: 'rgba(4,8,14,.9)',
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
              className="relative whitespace-nowrap px-4 py-3 text-xs font-semibold tracking-wide transition"
              style={{
                color: on ? 'var(--neon)' : 'var(--muted-ink)',
                borderBottom: on ? '2px solid var(--neon)' : '2px solid transparent',
              }}
            >
              <span className="mr-1">{t.icon}</span>
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
