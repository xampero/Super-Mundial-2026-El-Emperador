// HONORES — Funny "certificates of honor" awarded to players.
// The user explicitly asked to make these GRACIOSOS (funny).
//
// Each honor has:
//   - key: stable identifier
//   - emoji: trophy emoji
//   - title: the official-sounding name (comedic)
//   - shortDesc: shown on the card
//   - certDesc: longer text for the printable certificate (more ridiculous)
//   - cls: color theme class
//   - funny: true marks the "ironic" honores (red certificate instead of gold)
//   - certFooter: a fake "issuing authority" line on the certificate

export type HonorDef = {
  key: string;
  emoji: string;
  title: string;
  shortDesc: string;
  cls: string;
  funny?: boolean;
  certFooter: string;
};

export const HONOR_DEFS: HonorDef[] = [
  // ── Honores "en serio" (certificado dorado) ──
  {
    key: 'sniper',
    emoji: '🎯',
    title: 'FRANCOTIRADOR',
    shortDesc: 'Clava el marcador como un verdugo.',
    cls: 'honor-sniper',
    certFooter: 'Consejo Mundialista de Francotiradores de SofaScore',
  },
  {
    key: 'racha',
    emoji: '🔥',
    title: 'EN LLAMAS',
    shortDesc: 'Imparable como un micro en hora pico.',
    cls: 'honor-racha',
    certFooter: 'Cuerpo de Bomberos Futbolísticos Internacionales',
  },
  {
    key: 'cons',
    emoji: '⚖️',
    title: 'EL SEÑOR FIABLE',
    shortDesc: 'La pared del grupo, el que todos copian.',
    cls: 'honor-consistente',
    certFooter: 'Instituto Suizo de Predicciones Confiables (sucursal La Paz)',
  },
  {
    key: 'maquina',
    emoji: '⚙️',
    title: 'MÁQUINA DE GRUPOS',
    shortDesc: 'La fase fácil no se te resiste.',
    cls: 'honor-goleador',
    certFooter: 'Sindicato de Analistas de Primera Ronda',
  },
  {
    key: 'vidente',
    emoji: '🔮',
    title: 'EL BOLA MÁGICA',
    shortDesc: 'Miras al futuro y el futuro te debe plata.',
    cls: 'honor-predictor',
    certFooter: 'Asociación de Videntes, Cartomantes y Similares — filial Mundial',
  },

  // ── Honores irónicos (certificado rojo) — los más graciosos ──
  {
    key: 'incomp',
    emoji: '🤡',
    title: 'GANÓ SIN MERECERLO',
    shortDesc: 'No clavás un marcador pero igual estás arriba. Sospechoso.',
    cls: 'honor-ironico',
    funny: true,
    certFooter: 'Tribunal del Santo Oficio del Fair Play (sin comentarios)',
  },
  {
    key: 'colero',
    emoji: '🪣',
    title: 'FAROLERO MAYOR',
    shortDesc: '¡Honestidad brutal! Otro Mundial será.',
    cls: 'honor-ironico',
    funny: true,
    certFooter: 'Orden Nacional de los Que Piden Revancha "el año que viene"',
  },
  {
    key: 'optimista',
    emoji: '🚀',
    title: 'SOÑADOR CRÓNICO',
    shortDesc: 'Cree que cada partido termina 7-3.',
    cls: 'honor-goleador',
    funny: true,
    certFooter: 'Liga Internacional de Optimistas Desadaptados (LIOD)',
  },
  {
    key: 'empatero',
    emoji: '🤝',
    title: 'SU SANTIDAD DEL EMPATE',
    shortDesc: 'Su paz interior tiene un costo: 0 pts.',
    cls: 'honor-consistente',
    funny: true,
    certFooter: 'Consejo Mundial de Árbitros Indecisos y Suizos Neutrales',
  },
  {
    key: 'kamikaze',
    emoji: '💥',
    title: 'BOMBERO NUCLEAR',
    shortDesc: 'Cree que todos los partidos terminan como NBA.',
    cls: 'honor-racha',
    funny: true,
    certFooter: 'Federación de Pacientes con Exceso de Testosterona Deportiva',
  },
  {
    key: 'dormido',
    emoji: '😴',
    title: 'EL DEL OTRO GRUPO DE WHATSAPP',
    shortDesc: 'Se enteró del Mundial por una story de Instagram.',
    cls: 'honor-ironico',
    funny: true,
    certFooter: 'Asociación de Espectadores Crónicos desde el Sofá (AECS)',
  },

  // ── 3 HONORES NUEVOS (gracisos) ──
  {
    key: 'local',
    emoji: '💍',
    title: 'CASADO CON EL LOCAL',
    shortDesc: 'Siempre apuesta por el equipo de casa. Fidelidad conyugal deportiva.',
    cls: 'honor-goleador',
    funny: true,
    certFooter: 'Registro Civil de Matrimonios Deportivos — partida Nº 2026',
  },
  {
    key: 'corazon',
    emoji: '💔',
    title: 'ESPERANZA ROTA',
    shortDesc: 'Mayor racha de partidos fallidos seguidos. El Mundial le rompió el alma.',
    cls: 'honor-ironico',
    funny: true,
    certFooter: 'Liga de Corazones Rotos y Promesas Incumplidas (filial La Paz)',
  },
  {
    key: 'visitante',
    emoji: '🚌',
    title: 'VISITANTE PROFESIONAL',
    shortDesc: 'Siempre apuesta por el visitante. Vive de maleta y no le gusta la casa.',
    cls: 'honor-predictor',
    funny: true,
    certFooter: 'Sindicato Único de Viajeros, Visitantes y Nómades Deportivos',
  },
];
