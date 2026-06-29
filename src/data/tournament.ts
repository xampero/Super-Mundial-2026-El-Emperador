// Tournament schedule data for Mundial 2026.
// 12 groups (A-L), 104 matches total.
// Extracted verbatim from the original game HTML.

export type GroupMatch = [date: string, team1: string, team2: string];
export type GroupSchedule = Record<string, GroupMatch[]>;

export const GROUPS: Record<string, string[]> = {
  A: ['🇲🇽 México', '🇿🇦 Sudáfrica', '🇰🇷 Corea del Sur', '🇨🇿 Chequia'],
  B: ['🇨🇦 Canadá', '🇨🇭 Suiza', '🇶🇦 Qatar', '🇧🇦 Bosnia'],
  C: ['🇧🇷 Brasil', '🇲🇦 Marruecos', '🇭🇹 Haití', '🏴󠁧󠁢󠁳󠁣󠁴󠁿 Escocia'],
  D: ['🇺🇸 Estados Unidos', '🇵🇾 Paraguay', '🇦🇺 Australia', '🇹🇷 Turquía'],
  E: ['🇩🇪 Alemania', '🇨🇼 Curazao', '🇨🇮 Costa de Marfil', '🇪🇨 Ecuador'],
  F: ['🇳🇱 Países Bajos', '🇯🇵 Japón', '🇹🇳 Túnez', '🇸🇪 Suecia'],
  G: ['🇧🇪 Bélgica', '🇪🇬 Egipto', '🇮🇷 Irán', '🇳🇿 Nueva Zelanda'],
  H: ['🇪🇸 España', '🇨🇻 Cabo Verde', '🇸🇦 Arabia Saudita', '🇺🇾 Uruguay'],
  I: ['🇫🇷 Francia', '🇸🇳 Senegal', '🇳🇴 Noruega', '🇮🇶 Iraq'],
  J: ['🇦🇷 Argentina', '🇩🇿 Argelia', '🇦🇹 Austria', '🇯🇴 Jordania'],
  K: ['🇵🇹 Portugal', '🇨🇴 Colombia', '🇺🇿 Uzbekistán', '🇨🇩 DR Congo'],
  L: ['🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra', '🇭🇷 Croacia', '🇬🇭 Ghana', '🇵🇦 Panamá'],
};

export const GM: GroupSchedule = {
  A: [
    ['11 Jun', '🇲🇽 México', '🇿🇦 Sudáfrica'],
    ['11 Jun', '🇰🇷 Corea del Sur', '🇨🇿 Chequia'],
    ['18 Jun', '🇨🇿 Chequia', '🇿🇦 Sudáfrica'],
    ['18 Jun', '🇲🇽 México', '🇰🇷 Corea del Sur'],
    ['24 Jun', '🇨🇿 Chequia', '🇲🇽 México'],
    ['24 Jun', '🇿🇦 Sudáfrica', '🇰🇷 Corea del Sur'],
  ],
  B: [
    ['12 Jun', '🇨🇦 Canadá', '🇧🇦 Bosnia'],
    ['13 Jun', '🇶🇦 Qatar', '🇨🇭 Suiza'],
    ['18 Jun', '🇨🇭 Suiza', '🇧🇦 Bosnia'],
    ['18 Jun', '🇨🇦 Canadá', '🇶🇦 Qatar'],
    ['24 Jun', '🇨🇭 Suiza', '🇨🇦 Canadá'],
    ['24 Jun', '🇧🇦 Bosnia', '🇶🇦 Qatar'],
  ],
  C: [
    ['13 Jun', '🇭🇹 Haití', '🏴󠁧󠁢󠁳󠁣󠁴󠁿 Escocia'],
    ['13 Jun', '🇧🇷 Brasil', '🇲🇦 Marruecos'],
    ['19 Jun', '🇧🇷 Brasil', '🇭🇹 Haití'],
    ['19 Jun', '🏴󠁧󠁢󠁳󠁣󠁴󠁿 Escocia', '🇲🇦 Marruecos'],
    ['24 Jun', '🏴󠁧󠁢󠁳󠁣󠁴󠁿 Escocia', '🇧🇷 Brasil'],
    ['24 Jun', '🇲🇦 Marruecos', '🇭🇹 Haití'],
  ],
  D: [
    ['12 Jun', '🇺🇸 Estados Unidos', '🇵🇾 Paraguay'],
    ['14 Jun', '🇦🇺 Australia', '🇹🇷 Turquía'],
    ['19 Jun', '🇹🇷 Turquía', '🇵🇾 Paraguay'],
    ['19 Jun', '🇺🇸 Estados Unidos', '🇦🇺 Australia'],
    ['25 Jun', '🇹🇷 Turquía', '🇺🇸 Estados Unidos'],
    ['25 Jun', '🇵🇾 Paraguay', '🇦🇺 Australia'],
  ],
  E: [
    ['14 Jun', '🇨🇮 Costa de Marfil', '🇪🇨 Ecuador'],
    ['14 Jun', '🇩🇪 Alemania', '🇨🇼 Curazao'],
    ['20 Jun', '🇩🇪 Alemania', '🇨🇮 Costa de Marfil'],
    ['20 Jun', '🇪🇨 Ecuador', '🇨🇼 Curazao'],
    ['25 Jun', '🇨🇼 Curazao', '🇨🇮 Costa de Marfil'],
    ['25 Jun', '🇪🇨 Ecuador', '🇩🇪 Alemania'],
  ],
  F: [
    ['14 Jun', '🇳🇱 Países Bajos', '🇯🇵 Japón'],
    ['14 Jun', '🇸🇪 Suecia', '🇹🇳 Túnez'],
    ['20 Jun', '🇳🇱 Países Bajos', '🇸🇪 Suecia'],
    ['21 Jun', '🇹🇳 Túnez', '🇯🇵 Japón'],
    ['25 Jun', '🇯🇵 Japón', '🇸🇪 Suecia'],
    ['25 Jun', '🇹🇳 Túnez', '🇳🇱 Países Bajos'],
  ],
  G: [
    ['15 Jun', '🇮🇷 Irán', '🇳🇿 Nueva Zelanda'],
    ['15 Jun', '🇧🇪 Bélgica', '🇪🇬 Egipto'],
    ['21 Jun', '🇧🇪 Bélgica', '🇮🇷 Irán'],
    ['21 Jun', '🇳🇿 Nueva Zelanda', '🇪🇬 Egipto'],
    ['26 Jun', '🇪🇬 Egipto', '🇮🇷 Irán'],
    ['26 Jun', '🇳🇿 Nueva Zelanda', '🇧🇪 Bélgica'],
  ],
  H: [
    ['15 Jun', '🇸🇦 Arabia Saudita', '🇺🇾 Uruguay'],
    ['15 Jun', '🇪🇸 España', '🇨🇻 Cabo Verde'],
    ['21 Jun', '🇺🇾 Uruguay', '🇨🇻 Cabo Verde'],
    ['21 Jun', '🇪🇸 España', '🇸🇦 Arabia Saudita'],
    ['26 Jun', '🇨🇻 Cabo Verde', '🇸🇦 Arabia Saudita'],
    ['26 Jun', '🇺🇾 Uruguay', '🇪🇸 España'],
  ],
  I: [
    ['16 Jun', '🇫🇷 Francia', '🇸🇳 Senegal'],
    ['16 Jun', '🇮🇶 Iraq', '🇳🇴 Noruega'],
    ['22 Jun', '🇳🇴 Noruega', '🇸🇳 Senegal'],
    ['22 Jun', '🇫🇷 Francia', '🇮🇶 Iraq'],
    ['26 Jun', '🇳🇴 Noruega', '🇫🇷 Francia'],
    ['26 Jun', '🇸🇳 Senegal', '🇮🇶 Iraq'],
  ],
  J: [
    ['16 Jun', '🇦🇷 Argentina', '🇩🇿 Argelia'],
    ['17 Jun', '🇦🇹 Austria', '🇯🇴 Jordania'],
    ['22 Jun', '🇦🇷 Argentina', '🇦🇹 Austria'],
    ['22 Jun', '🇯🇴 Jordania', '🇩🇿 Argelia'],
    ['27 Jun', '🇩🇿 Argelia', '🇦🇹 Austria'],
    ['27 Jun', '🇯🇴 Jordania', '🇦🇷 Argentina'],
  ],
  K: [
    ['17 Jun', '🇵🇹 Portugal', '🇨🇩 DR Congo'],
    ['17 Jun', '🇺🇿 Uzbekistán', '🇨🇴 Colombia'],
    ['23 Jun', '🇵🇹 Portugal', '🇺🇿 Uzbekistán'],
    ['23 Jun', '🇨🇴 Colombia', '🇨🇩 DR Congo'],
    ['27 Jun', '🇨🇴 Colombia', '🇵🇹 Portugal'],
    ['27 Jun', '🇨🇩 DR Congo', '🇺🇿 Uzbekistán'],
  ],
  L: [
    ['17 Jun', '🇬🇭 Ghana', '🇵🇦 Panamá'],
    ['17 Jun', '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra', '🇭🇷 Croacia'],
    ['23 Jun', '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra', '🇬🇭 Ghana'],
    ['23 Jun', '🇵🇦 Panamá', '🇭🇷 Croacia'],
    ['27 Jun', '🇵🇦 Panamá', '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra'],
    ['27 Jun', '🇭🇷 Croacia', '🇬🇭 Ghana'],
  ],
};

export type ElimRound = {
  id: string;
  name: string;
  dates: string;
  count: number;
};

export const EROUNDS: ElimRound[] = [
  { id: 'r32', name: '32avos de final', dates: '28 Jun – 3 Jul', count: 16 },
  { id: 'r16', name: 'Octavos de final', dates: '6 – 9 Jul', count: 8 },
  { id: 'qf', name: 'Cuartos de final', dates: '11 – 12 Jul', count: 4 },
  { id: 'sf', name: 'Semifinales', dates: '14 – 15 Jul', count: 2 },
  { id: 'tp', name: '3er puesto', dates: '18 Jul', count: 1 },
  { id: 'fin', name: 'Gran Final 🏆', dates: '19 Jul · MetLife NJ', count: 1 },
];

export const TOURNAMENT_INFO = {
  name: 'Super Mundial 2026',
  subtitle: 'El Emperador',
  datesLabel: '11 Jun – 19 Jul',
  totalMatches: 104,
  totalGroups: 12,
};

/**
 * Kick-off times (HH:MM, 24h, hora Bolivia) for specific matches, keyed by
 * match id (e.g. "g_L_4"). The schedule only carries dates, so this map is
 * the source of truth for real kick-off times. Matches not listed here fall
 * back to noon (12:00) as a neutral reference.
 *
 * Update this map as the admin confirms real kick-off times.
 */
export const MATCH_TIMES: Record<string, string> = {
  'g_L_4': '17:00', // Panamá vs Inglaterra — 27 Jun, 5PM hora Bolivia
};

/**
 * CRUCES CONFIRMADOS DE 16AVOS DE FINAL (32avos) — 16 partidos.
 * Fixture oficial definitivo, fase de grupos ya cerrada (28/06/2026).
 * Estos se usan como valor inicial para los partidos e_r32_* en lugar
 * de "Por definir", y la migración del store los fuerza si Firebase
 * todavía tiene datos viejos.
 */
export const R32_CROSSES: { t1: string; t2: string; date: string }[] = [
  { t1: '🇿🇦 Sudáfrica', t2: '🇨🇦 Canadá', date: '28 Jun · 16:00 · Los Ángeles' },
  { t1: '🇧🇷 Brasil', t2: '🇯🇵 Japón', date: '29 Jun · 14:00 · Houston' },
  { t1: '🇩🇪 Alemania', t2: '🇵🇾 Paraguay', date: '29 Jun · 17:30 · Boston' },
  { t1: '🇳🇱 Países Bajos', t2: '🇲🇦 Marruecos', date: '29 Jun · 22:00 · Monterrey' },
  { t1: '🇨🇮 Costa de Marfil', t2: '🇳🇴 Noruega', date: '30 Jun · 14:00 · Dallas' },
  { t1: '🇫🇷 Francia', t2: '🇸🇪 Suecia', date: '30 Jun · 18:00 · Nueva Jersey' },
  { t1: '🇲🇽 México', t2: '🇪🇨 Ecuador', date: '30 Jun · 22:00 · México DF' },
  { t1: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra', t2: '🇨🇩 RD del Congo', date: '1 Jul · 13:00 · Atlanta' },
  { t1: '🇧🇪 Bélgica', t2: '🇸🇳 Senegal', date: '1 Jul · 17:00 · Seattle' },
  { t1: '🇺🇸 Estados Unidos', t2: '🇧🇦 Bosnia y Herzegovina', date: '1 Jul · 21:00 · San Francisco' },
  { t1: '🇪🇸 España', t2: '🇦🇹 Austria', date: '2 Jul · 16:00 · Los Ángeles' },
  { t1: '🇵🇹 Portugal', t2: '🇭🇷 Croacia', date: '2 Jul · 20:00 · Toronto' },
  { t1: '🇨🇭 Suiza', t2: '🇩🇿 Argelia', date: '2 Jul · 23:59 · Vancouver' },
  { t1: '🇦🇺 Australia', t2: '🇪🇬 Egipto', date: '3 Jul · 15:00 · Dallas' },
  { t1: '🇦🇷 Argentina', t2: '🇨🇻 Cabo Verde', date: '3 Jul · 19:00 · Miami' },
  { t1: '🇨🇴 Colombia', t2: '🇬🇭 Ghana', date: '3 Jul · 22:30 · Kansas City' },
];

/**
 * Build the initial set of empty matches for a fresh tournament.
 * Used when resetting the game or initializing Firestore.
 * For the R32 round, uses the confirmed crosses above.
 */
export function buildInitialMatches() {
  const gM: Record<string, { t1: string; t2: string; date: string; g1: ''; g2: '' }> = {};
  const eM: Record<string, { t1: string; t2: string; date: string; g1: ''; g2: ''; round: string }> = {};

  Object.keys(GM).forEach((g) =>
    GM[g].forEach((m, i) => {
      gM[`g_${g}_${i}`] = { t1: m[1], t2: m[2], date: m[0], g1: '', g2: '' };
    })
  );
  EROUNDS.forEach((r) => {
    for (let i = 0; i < r.count; i++) {
      if (r.id === 'r32' && R32_CROSSES[i]) {
        eM[`e_${r.id}_${i}`] = {
          t1: R32_CROSSES[i].t1,
          t2: R32_CROSSES[i].t2,
          date: R32_CROSSES[i].date,
          g1: '',
          g2: '',
          round: r.id,
        };
      } else {
        eM[`e_${r.id}_${i}`] = {
          t1: 'Por definir',
          t2: 'Por definir',
          date: r.dates,
          g1: '',
          g2: '',
          round: r.id,
        };
      }
    }
  });
  return { gM, eM };
}
