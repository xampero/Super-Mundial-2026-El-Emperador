// Team intelligence data for World Cup 2026 — extracted from the original game HTML.

export type TeamData = {
  id: string;
  flag: string;
  name: string;
  grupo: string;
  fifa: number;
  elo: number;
  coach: string;
  system: string;
  captain: string;
  valor: string;
  edadProm: number;
  mundiales: number;
  mejor: string;
  titulos: number;
  golesXp: number;
  v: number;
  e: number;
  d: number;
  probClasif: number;
  probCampeon: number;
  jugadorMasValioso: string;
  golesAnotados: number;
  golesRecibidos: number;
  jugadores: { pos: string; name: string; club: string; val: string }[];
  tactico: {
    esquema: string;
    posiciones: { x: number; y: number; name: string; gk?: boolean }[];
  };
  econ: {
    poblacion: string;
    pib: string;
    pibPerCapita: string;
    reservas: string;
    inflacion: string;
    deudaPib: string;
    tipoCambio: string;
    riesgoPais: string;
    exportPrinc: string;
    importPrinc: string;
  };
  metricas: {
    pibXjugador: string;
    pibXgol: string;
    valorPlantelPib: string;
    reservasXjugador: string;
    rankEco: number;
    rankFifa: number;
    diffRank: number;
  };
  curiosidades: string[];
};

export const TEAMS_DATA: TeamData[] = [
  {
    id:'arg', flag:'🇦🇷', name:'Argentina', grupo:'J',
    fifa:1, elo:2055, coach:'Lionel Scaloni', system:'4-3-3',
    captain:'Lionel Messi', valor:'€890M', edadProm:28.4,
    mundiales:18, mejor:'Campeón', titulos:3, golesXp:1.8,
    v:12, e:3, d:2, probClasif:94, probCampeon:18,
    jugadorMasValioso:'Julián Álvarez (€120M)',
    golesAnotados:2.1, golesRecibidos:0.8,
    jugadores:[
      {pos:'GK',name:'E. Martínez',club:'Aston Villa',val:'€40M'},
      {pos:'DEF',name:'N. Otamendi',club:'Benfica',val:'€15M'},
      {pos:'MED',name:'R. De Paul',club:'Atlético Madrid',val:'€40M'},
      {pos:'MED',name:'E. Mac Allister',club:'Liverpool',val:'€70M'},
      {pos:'DEL',name:'L. Messi',club:'Inter Miami',val:'€35M'},
      {pos:'DEL',name:'J. Álvarez',club:'Atlético Madrid',val:'€120M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Martínez',gk:true},
        {x:15,y:68,name:'Molina'},{x:35,y:68,name:'Romero'},{x:65,y:68,name:'Otamendi'},{x:85,y:68,name:'Acuña'},
        {x:20,y:46,name:'De Paul'},{x:50,y:40,name:'Mac Allister'},{x:80,y:46,name:'Enzo'},
        {x:20,y:18,name:'Di María'},{x:50,y:12,name:'Messi'},{x:80,y:18,name:'J.Álvarez'},
      ]
    },
    econ:{
      poblacion:'46M', pib:'$640B', pibPerCapita:'$13.900',
      reservas:'$28B', inflacion:'211%', deudaPib:'88%',
      tipoCambio:'1 USD = 1.060 ARS', riesgoPais:'1.800 pb',
      exportPrinc:'Soja y derivados', importPrinc:'Maquinaria',
    },
    metricas:{
      pibXjugador:'$24.6B', pibXgol:'$2.1B',
      valorPlantelPib:'0.14%', reservasXjugador:'$1.08B', rankEco:47, rankFifa:1, diffRank:-46,
    },
    curiosidades:[
      'Argentina es la única selección con 3 Balones de Oro en su plantel activo.',
      'Messi fue el máximo goleador del Mundial 2022 con 7 goles.',
      'La economía argentina es la 3ra más grande de Latinoamérica pese a la crisis.',
      'El plantel suma más de 500 partidos internacionales entre sus titulares.',
      'Argentina nunca fue eliminada en fase de grupos en los últimos 5 Mundiales.',
      'La inflación argentina (211%) es la más alta entre los 48 clasificados.',
    ]
  },
  {
    id:'bra', flag:'🇧🇷', name:'Brasil', grupo:'C',
    fifa:5, elo:2010, coach:'Dorival Júnior', system:'4-2-3-1',
    captain:'Marquinhos', valor:'€1.1B', edadProm:27.1,
    mundiales:22, mejor:'Campeón', titulos:5, golesXp:1.9,
    v:10, e:4, d:2, probClasif:91, probCampeon:14,
    jugadorMasValioso:'Vinicius Jr (€180M)',
    golesAnotados:1.9, golesRecibidos:0.9,
    jugadores:[
      {pos:'GK',name:'Alisson',club:'Liverpool',val:'€45M'},
      {pos:'DEF',name:'Marquinhos',club:'PSG',val:'€45M'},
      {pos:'MED',name:'Casemiro',club:'Man United',val:'€25M'},
      {pos:'MED',name:'Rodrygo',club:'Real Madrid',val:'€100M'},
      {pos:'DEL',name:'Vinicius Jr',club:'Real Madrid',val:'€180M'},
      {pos:'DEL',name:'Endrick',club:'Real Madrid',val:'€60M'},
    ],
    tactico:{
      esquema:'4-2-3-1',
      posiciones:[
        {x:50,y:88,name:'Alisson',gk:true},
        {x:12,y:68,name:'Danilo'},{x:35,y:68,name:'Marquinhos'},{x:65,y:68,name:'Militão'},{x:88,y:68,name:'Wendell'},
        {x:35,y:50,name:'Casemiro'},{x:65,y:50,name:'Paquetá'},
        {x:18,y:28,name:'Raphinha'},{x:50,y:28,name:'Rodrygo'},{x:82,y:28,name:'Vini Jr'},
        {x:50,y:12,name:'Endrick'},
      ]
    },
    econ:{
      poblacion:'215M', pib:'$2.1T', pibPerCapita:'$9.700',
      reservas:'$335B', inflacion:'4.8%', deudaPib:'88%',
      tipoCambio:'1 USD = 5.15 BRL', riesgoPais:'180 pb',
      exportPrinc:'Soja, petróleo, hierro', importPrinc:'Electrónica',
    },
    metricas:{
      pibXjugador:'$80.8B', pibXgol:'$6.3B',
      valorPlantelPib:'0.05%', reservasXjugador:'$12.9B', rankEco:10, rankFifa:5, diffRank:5,
    },
    curiosidades:[
      'Brasil es el único país en participar en todos los Mundiales (22 de 22).',
      'Tiene el récord de más títulos mundiales: 5 (1958, 62, 70, 94, 2002).',
      'Vinicius Jr es el jugador más valioso del torneo con €180M.',
      'El PIB de Brasil es el más grande entre los países sudamericanos clasificados.',
      'Ronaldo (Fenômeno) sigue siendo el máximo goleador en Mundiales con 15 goles.',
      'Brasil tiene reservas internacionales que cubren casi 2 años de importaciones.',
    ]
  },
  {
    id:'fra', flag:'🇫🇷', name:'Francia', grupo:'I',
    fifa:2, elo:2048, coach:'Didier Deschamps', system:'4-2-3-1',
    captain:'Kylian Mbappé', valor:'€1.3B', edadProm:26.5,
    mundiales:16, mejor:'Campeón', titulos:2, golesXp:2.0,
    v:13, e:2, d:1, probClasif:95, probCampeon:16,
    jugadorMasValioso:'Kylian Mbappé (€180M)',
    golesAnotados:2.3, golesRecibidos:0.7,
    jugadores:[
      {pos:'GK',name:'M. Maignan',club:'AC Milan',val:'€35M'},
      {pos:'DEF',name:'T. Hernández',club:'AC Milan',val:'€60M'},
      {pos:'MED',name:'A. Tchouaméni',club:'Real Madrid',val:'€80M'},
      {pos:'MED',name:'A. Griezmann',club:'Atlético Madrid',val:'€35M'},
      {pos:'DEL',name:'K. Mbappé',club:'Real Madrid',val:'€180M'},
      {pos:'DEL',name:'O. Dembélé',club:'PSG',val:'€80M'},
    ],
    tactico:{
      esquema:'4-2-3-1',
      posiciones:[
        {x:50,y:88,name:'Maignan',gk:true},
        {x:12,y:68,name:'Kounde'},{x:35,y:68,name:'Upamecano'},{x:65,y:68,name:'Saliba'},{x:88,y:68,name:'T.Hernández'},
        {x:35,y:50,name:'Tchouaméni'},{x:65,y:50,name:'Camavinga'},
        {x:18,y:28,name:'Dembélé'},{x:50,y:28,name:'Griezmann'},{x:82,y:28,name:'Coman'},
        {x:50,y:12,name:'Mbappé'},
      ]
    },
    econ:{
      poblacion:'68M', pib:'$3.0T', pibPerCapita:'$44.400',
      reservas:'$240B', inflacion:'2.2%', deudaPib:'111%',
      tipoCambio:'1 USD = 0.92 EUR', riesgoPais:'45 pb',
      exportPrinc:'Aeronáutica, lujo, autos', importPrinc:'Energía, electrónica',
    },
    metricas:{
      pibXjugador:'$115B', pibXgol:'$8.1B',
      valorPlantelPib:'0.04%', reservasXjugador:'$9.2B', rankEco:7, rankFifa:2, diffRank:5,
    },
    curiosidades:[
      'Francia ganó el Mundial del 98 con 12 jugadores hijos de inmigrantes.',
      'Mbappé es el capitán más joven de la historia de Les Bleus.',
      'El plantel francés tiene un valor de mercado superior al PIB de 30 países.',
      'Griezmann suma más partidos mundialistas que cualquier francés vivo.',
      'Francia exporta más "lujo" que cualquier nación participante del torneo.',
      'El índice de desarrollo humano de Francia es el 28vo del mundo.',
    ]
  },
  {
    id:'esp', flag:'🇪🇸', name:'España', grupo:'H',
    fifa:3, elo:2040, coach:'Luis de la Fuente', system:'4-3-3',
    captain:'Álvaro Morata', valor:'€950M', edadProm:25.8,
    mundiales:16, mejor:'Campeón', titulos:1, golesXp:1.7,
    v:11, e:4, d:2, probClasif:91, probCampeon:12,
    jugadorMasValioso:'Pedri (€120M)',
    golesAnotados:1.8, golesRecibidos:0.6,
    jugadores:[
      {pos:'GK',name:'U. Simón',club:'Athletic Club',val:'€25M'},
      {pos:'DEF',name:'D. Carvajal',club:'Real Madrid',val:'€20M'},
      {pos:'MED',name:'Pedri',club:'Barcelona',val:'€120M'},
      {pos:'MED',name:'Gavi',club:'Barcelona',val:'€90M'},
      {pos:'DEL',name:'Á. Morata',club:'Atlético Madrid',val:'€30M'},
      {pos:'DEL',name:'L. Yamal',club:'Barcelona',val:'€130M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'U.Simón',gk:true},
        {x:12,y:68,name:'Carvajal'},{x:35,y:68,name:'Le Normand'},{x:65,y:68,name:'Laporte'},{x:88,y:68,name:'Cucurella'},
        {x:22,y:46,name:'Pedri'},{x:50,y:42,name:'Rodri'},{x:78,y:46,name:'Gavi'},
        {x:18,y:16,name:'Yamal'},{x:50,y:10,name:'Morata'},{x:82,y:16,name:'Williams'},
      ]
    },
    econ:{
      poblacion:'47M', pib:'$1.6T', pibPerCapita:'$33.000',
      reservas:'$92B', inflacion:'3.5%', deudaPib:'107%',
      tipoCambio:'1 USD = 0.92 EUR', riesgoPais:'90 pb',
      exportPrinc:'Autos, maquinaria, alimentos', importPrinc:'Petróleo, gas',
    },
    metricas:{
      pibXjugador:'$61.5B', pibXgol:'$4.2B',
      valorPlantelPib:'0.06%', reservasXjugador:'$3.5B', rankEco:15, rankFifa:3, diffRank:12,
    },
    curiosidades:[
      'España ganó el Mundial 2010, 2 Eurocopas y la Nations League consecutivamente.',
      'Lamine Yamal puede ser el jugador más joven en marcar en un Mundial.',
      'La tasa de desempleo juvenil en España supera el 25%, la más alta de los clasificados europeos.',
      'Rodri fue el Balón de Oro 2024, primer español en lograrlo en 14 años.',
      'España ha ganado más trofeos UEFA en los últimos 20 años que cualquier otra nación.',
      'El turismo representa el 12.4% del PIB español, récord entre los clasificados.',
    ]
  },
  {
    id:'eng', flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', name:'Inglaterra', grupo:'L',
    fifa:4, elo:2020, coach:'Gareth Southgate', system:'4-3-3',
    captain:'Harry Kane', valor:'€1.1B', edadProm:27.2,
    mundiales:16, mejor:'Campeón', titulos:1, golesXp:1.6,
    v:10, e:5, d:2, probClasif:89, probCampeon:10,
    jugadorMasValioso:'Jude Bellingham (€180M)',
    golesAnotados:1.7, golesRecibidos:0.8,
    jugadores:[
      {pos:'GK',name:'J. Pickford',club:'Everton',val:'€18M'},
      {pos:'DEF',name:'K. Walker',club:'Man City',val:'€15M'},
      {pos:'MED',name:'J. Bellingham',club:'Real Madrid',val:'€180M'},
      {pos:'MED',name:'D. Rice',club:'Arsenal',val:'€100M'},
      {pos:'DEL',name:'H. Kane',club:'Bayern Munich',val:'€80M'},
      {pos:'DEL',name:'P. Foden',club:'Man City',val:'€120M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Pickford',gk:true},
        {x:12,y:68,name:'Walker'},{x:35,y:68,name:'Stones'},{x:65,y:68,name:'Maguire'},{x:88,y:68,name:'Trippier'},
        {x:22,y:46,name:'Rice'},{x:50,y:42,name:'Bellingham'},{x:78,y:46,name:'Saka'},
        {x:18,y:16,name:'Foden'},{x:50,y:10,name:'Kane'},{x:82,y:16,name:'Sterling'},
      ]
    },
    econ:{
      poblacion:'68M', pib:'$3.1T', pibPerCapita:'$46.000',
      reservas:'$175B', inflacion:'4.0%', deudaPib:'101%',
      tipoCambio:'1 USD = 0.79 GBP', riesgoPais:'30 pb',
      exportPrinc:'Servicios financieros, autos', importPrinc:'Energía, alimentos',
    },
    metricas:{
      pibXjugador:'$119B', pibXgol:'$7.4B',
      valorPlantelPib:'0.04%', reservasXjugador:'$6.7B', rankEco:6, rankFifa:4, diffRank:2,
    },
    curiosidades:[
      `"It's coming home" es el lamento más famoso del fútbol mundial desde 1996.`,
      'Inglaterra fue el primer campeón mundial de la historia en 1966.',
      'La Premier League genera más ingresos que el PIB de varios países participantes.',
      'Bellingham fue el primer jugador en marcar en 5 debuts consecutivos con el Real Madrid.',
      'Londres es el mayor centro financiero del mundo junto con Nueva York.',
      'El NHS (sistema de salud) es el empleador más grande de Europa.',
    ]
  },
  {
    id:'ger', flag:'🇩🇪', name:'Alemania', grupo:'E',
    fifa:12, elo:1975, coach:'Julian Nagelsmann', system:'4-2-3-1',
    captain:'Manuel Neuer', valor:'€780M', edadProm:26.9,
    mundiales:20, mejor:'Campeón', titulos:4, golesXp:1.7,
    v:9, e:3, d:3, probClasif:81, probCampeon:7,
    jugadorMasValioso:'Florian Wirtz (€130M)',
    golesAnotados:1.7, golesRecibidos:1.0,
    jugadores:[
      {pos:'GK',name:'M. Neuer',club:'Bayern Munich',val:'€8M'},
      {pos:'DEF',name:'A. Rüdiger',club:'Real Madrid',val:'€30M'},
      {pos:'MED',name:'J. Kimmich',club:'Bayern Munich',val:'€60M'},
      {pos:'MED',name:'F. Wirtz',club:'Bayer Leverkusen',val:'€130M'},
      {pos:'DEL',name:'K. Havertz',club:'Arsenal',val:'€70M'},
      {pos:'DEL',name:'L. Gnabry',club:'Bayern Munich',val:'€40M'},
    ],
    tactico:{
      esquema:'4-2-3-1',
      posiciones:[
        {x:50,y:88,name:'Neuer',gk:true},
        {x:12,y:68,name:'Mittelstädt'},{x:35,y:68,name:'Schlotterbeck'},{x:65,y:68,name:'Rüdiger'},{x:88,y:68,name:'Kimmich'},
        {x:35,y:50,name:'Andrich'},{x:65,y:50,name:'Goretzka'},
        {x:18,y:28,name:'Gnabry'},{x:50,y:28,name:'Musiala'},{x:82,y:28,name:'Wirtz'},
        {x:50,y:12,name:'Havertz'},
      ]
    },
    econ:{
      poblacion:'84M', pib:'$4.5T', pibPerCapita:'$53.000',
      reservas:'$310B', inflacion:'2.8%', deudaPib:'64%',
      tipoCambio:'1 USD = 0.92 EUR', riesgoPais:'20 pb',
      exportPrinc:'Autos, maquinaria, química', importPrinc:'Energía, electrónica',
    },
    metricas:{
      pibXjugador:'$173B', pibXgol:'$12.5B',
      valorPlantelPib:'0.02%', reservasXjugador:'$11.9B', rankEco:3, rankFifa:12, diffRank:-9,
    },
    curiosidades:[
      'Alemania es la 3ra economía del mundo y la mayor de Europa.',
      'Tiene 4 títulos mundiales, mismo número de años que es la primera economía europea.',
      'El "Mittelstand" alemán (PYMEs industriales) es el motor económico más sólido del mundo.',
      'Wirtz y Musiala tienen menos de 23 años y suman más de €250M en valor de mercado.',
      'Alemania fue sede del Mundial 1974 y 2006, dos de los mejor organizados de la historia.',
      'La deuda pública alemana (64% PIB) es la más baja entre las potencias europeas clasificadas.',
    ]
  },
  {
    id:'por', flag:'🇵🇹', name:'Portugal', grupo:'K',
    fifa:6, elo:2005, coach:'Roberto Martínez', system:'4-3-3',
    captain:'Cristiano Ronaldo', valor:'€850M', edadProm:28.1,
    mundiales:9, mejor:'3er puesto (1966)', titulos:0, golesXp:1.8,
    v:10, e:3, d:3, probClasif:84, probCampeon:8,
    jugadorMasValioso:'Rafael Leão (€90M)',
    golesAnotados:2.0, golesRecibidos:0.9,
    jugadores:[
      {pos:'GK',name:'D. Costa',club:'Al-Qadsiah',val:'€3M'},
      {pos:'DEF',name:'R. Cancelo',club:'Barcelona',val:'€25M'},
      {pos:'MED',name:'B. Fernandes',club:'Man United',val:'€60M'},
      {pos:'MED',name:'Vitinha',club:'PSG',val:'€60M'},
      {pos:'DEL',name:'C. Ronaldo',club:'Al-Nassr',val:'€15M'},
      {pos:'DEL',name:'R. Leão',club:'AC Milan',val:'€90M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'D.Costa',gk:true},
        {x:12,y:68,name:'Cancelo'},{x:35,y:68,name:'Pepe'},{x:65,y:68,name:'Dias'},{x:88,y:68,name:'Guerreiro'},
        {x:22,y:46,name:'Vitinha'},{x:50,y:42,name:'Palhinha'},{x:78,y:46,name:'B.Fernandes'},
        {x:18,y:16,name:'Leão'},{x:50,y:10,name:'Ronaldo'},{x:82,y:16,name:'Gonçalves'},
      ]
    },
    econ:{
      poblacion:'10M', pib:'$280B', pibPerCapita:'$28.000',
      reservas:'$36B', inflacion:'2.4%', deudaPib:'99%',
      tipoCambio:'1 USD = 0.92 EUR', riesgoPais:'70 pb',
      exportPrinc:'Turismo, corcho, vino', importPrinc:'Petróleo, gas, maquinaria',
    },
    metricas:{
      pibXjugador:'$10.8B', pibXgol:'$2.3B',
      valorPlantelPib:'0.30%', reservasXjugador:'$1.38B', rankEco:53, rankFifa:6, diffRank:47,
    },
    curiosidades:[
      'Cristiano Ronaldo es el máximo goleador de la historia del fútbol masculino con +900 goles.',
      'Portugal produce el 50% del corcho mundial, el mayor productor absoluto.',
      'El plantel portugués tiene un valor de mercado equivalente al 0.3% de su PIB, récord relativo.',
      'Portugal fue el primer europeo en clasificar para el Mundial 2026.',
      'El vino de Oporto y el corcho son las exportaciones más reconocidas del país.',
      'Ronaldo y Messi disputarán su último Mundial juntos, el evento deportivo más visto de la historia.',
    ]
  },
  {
    id:'ned', flag:'🇳🇱', name:'Países Bajos', grupo:'F',
    fifa:7, elo:1995, coach:'Ronald Koeman', system:'4-3-3',
    captain:'Virgil van Dijk', valor:'€820M', edadProm:27.5,
    mundiales:11, mejor:'Finalista (3 veces)', titulos:0, golesXp:1.7,
    v:9, e:4, d:3, probClasif:82, probCampeon:7,
    jugadorMasValioso:'Cody Gakpo (€80M)',
    golesAnotados:1.8, golesRecibidos:0.9,
    jugadores:[
      {pos:'GK',name:'B. Flekken',club:'Brentford',val:'€12M'},
      {pos:'DEF',name:'V. van Dijk',club:'Liverpool',val:'€40M'},
      {pos:'MED',name:'F. de Jong',club:'Barcelona',val:'€70M'},
      {pos:'MED',name:'T. Reijnders',club:'AC Milan',val:'€45M'},
      {pos:'DEL',name:'C. Gakpo',club:'Liverpool',val:'€80M'},
      {pos:'DEL',name:'D. Dumfries',club:'Inter Milan',val:'€35M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Flekken',gk:true},
        {x:12,y:68,name:'Dumfries'},{x:35,y:68,name:'De Vrij'},{x:65,y:68,name:'Van Dijk'},{x:88,y:68,name:'Blind'},
        {x:22,y:46,name:'F.de Jong'},{x:50,y:42,name:'Reijnders'},{x:78,y:46,name:'Schouten'},
        {x:18,y:16,name:'Malen'},{x:50,y:10,name:'Gakpo'},{x:82,y:16,name:'Bergwijn'},
      ]
    },
    econ:{
      poblacion:'17.9M', pib:'$1.1T', pibPerCapita:'$62.000',
      reservas:'$72B', inflacion:'3.1%', deudaPib:'50%',
      tipoCambio:'1 USD = 0.92 EUR', riesgoPais:'25 pb',
      exportPrinc:'Maquinaria, química, alimentos', importPrinc:'Petróleo, tecnología',
    },
    metricas:{
      pibXjugador:'$42.3B', pibXgol:'$3.8B',
      valorPlantelPib:'0.07%', reservasXjugador:'$2.77B', rankEco:18, rankFifa:7, diffRank:11,
    },
    curiosidades:[
      'Los Países Bajos han llegado 3 veces a la final del Mundial sin ganarla jamás.',
      'El "Total Football" de Cruyff (1974) cambió para siempre la táctica mundial.',
      'El PIB per cápita holandés (€62k) es el más alto entre los clasificados europeos.',
      'El puerto de Róterdam es el más grande de Europa y hub logístico global.',
      'La deuda pública holandesa (50% PIB) es la más baja entre los clasificados con gran PIB.',
      'Los Países Bajos tienen el mayor número de bicicletas per cápita del planeta.',
    ]
  },
  {
    id:'uru', flag:'🇺🇾', name:'Uruguay', grupo:'H',
    fifa:16, elo:1930, coach:'Marcelo Bielsa', system:'4-4-2',
    captain:'Diego Godín', valor:'€420M', edadProm:28.8,
    mundiales:14, mejor:'Campeón', titulos:2, golesXp:1.4,
    v:8, e:4, d:4, probClasif:72, probCampeon:3,
    jugadorMasValioso:'Federico Valverde (€100M)',
    golesAnotados:1.4, golesRecibidos:1.0,
    jugadores:[
      {pos:'GK',name:'S. Rochet',club:'Inter Milan',val:'€12M'},
      {pos:'DEF',name:'J. Giménez',club:'Atlético Madrid',val:'€50M'},
      {pos:'MED',name:'F. Valverde',club:'Real Madrid',val:'€100M'},
      {pos:'MED',name:'R. Bentancur',club:'Tottenham',val:'€40M'},
      {pos:'DEL',name:'D. Núñez',club:'Liverpool',val:'€80M'},
      {pos:'DEL',name:'M. Araújo',club:'Barcelona',val:'€50M'},
    ],
    tactico:{
      esquema:'4-4-2',
      posiciones:[
        {x:50,y:88,name:'Rochet',gk:true},
        {x:12,y:68,name:'Nández'},{x:35,y:68,name:'Giménez'},{x:65,y:68,name:'Godín'},{x:88,y:68,name:'Viña'},
        {x:18,y:46,name:'Valverde'},{x:38,y:46,name:'Bentancur'},{x:62,y:46,name:'Ugarte'},{x:82,y:46,name:'Pellistri'},
        {x:32,y:14,name:'D.Núñez'},{x:68,y:14,name:'Araújo'},
      ]
    },
    econ:{
      poblacion:'3.5M', pib:'$74B', pibPerCapita:'$21.000',
      reservas:'$16B', inflacion:'5.1%', deudaPib:'60%',
      tipoCambio:'1 USD = 39 UYU', riesgoPais:'100 pb',
      exportPrinc:'Soja, carne, celulosa', importPrinc:'Petróleo, maquinaria',
    },
    metricas:{
      pibXjugador:'$2.85B', pibXgol:'$0.9B',
      valorPlantelPib:'0.57%', reservasXjugador:'$615M', rankEco:77, rankFifa:16, diffRank:61,
    },
    curiosidades:[
      'Uruguay ganó el primer Mundial de la historia en 1930, siendo el país más pequeño en lograrlo.',
      'Uruguay tiene 2 Mundiales con solo 3.5 millones de habitantes: récord per cápita.',
      'El PIB per cápita uruguayo es el más alto de Sudamérica después de Chile.',
      'Darwin Núñez fue el 2do fichaje más caro del Liverpool en su historia.',
      'Uruguay fue el primer país del mundo en legalizar el cannabis con regulación estatal.',
      'El plantel uruguayo tiene el mayor valor relativo al PIB nacional entre los sudamericanos.',
    ]
  },
  {
    id:'mex', flag:'🇲🇽', name:'México', grupo:'A',
    fifa:14, elo:1910, coach:'Javier Aguirre', system:'4-3-3',
    captain:'Hirving Lozano', valor:'€310M', edadProm:27.0,
    mundiales:17, mejor:'Cuartos de final', titulos:0, golesXp:1.3,
    v:7, e:5, d:4, probClasif:68, probCampeon:2,
    jugadorMasValioso:'Hirving Lozano (€30M)',
    golesAnotados:1.3, golesRecibidos:1.1,
    jugadores:[
      {pos:'GK',name:'G. Ochoa',club:'América',val:'€1M'},
      {pos:'DEF',name:'C. Salcedo',club:'Cruz Azul',val:'€4M'},
      {pos:'MED',name:'E. Herrera',club:'Atlas',val:'€8M'},
      {pos:'MED',name:'C. Canales',club:'Rayados',val:'€6M'},
      {pos:'DEL',name:'H. Lozano',club:'PSV',val:'€30M'},
      {pos:'DEL',name:'R. Jiménez',club:'Fulham',val:'€10M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Ochoa',gk:true},
        {x:12,y:68,name:'Sanchez'},{x:35,y:68,name:'Salcedo'},{x:65,y:68,name:'Moreno'},{x:88,y:68,name:'Gallardo'},
        {x:22,y:46,name:'Herrera'},{x:50,y:42,name:'Canales'},{x:78,y:46,name:'Gutiérrez'},
        {x:18,y:16,name:'Lozano'},{x:50,y:10,name:'R.Jiménez'},{x:82,y:16,name:'Vega'},
      ]
    },
    econ:{
      poblacion:'130M', pib:'$1.3T', pibPerCapita:'$10.000',
      reservas:'$220B', inflacion:'4.4%', deudaPib:'50%',
      tipoCambio:'1 USD = 17.5 MXN', riesgoPais:'160 pb',
      exportPrinc:'Petróleo, autos, electrónica', importPrinc:'Maquinaria, químicos',
    },
    metricas:{
      pibXjugador:'$50B', pibXgol:'$4.3B',
      valorPlantelPib:'0.02%', reservasXjugador:'$8.5B', rankEco:12, rankFifa:14, diffRank:2,
    },
    curiosidades:[
      'México será sede del Mundial 2026, la primera vez que co-organiza con 2 países.',
      'Es el único país no europeo o sudamericano en clasificar a 17 Mundiales.',
      'La "Quinta del 86" (Sánchez, Hugo Sánchez) aún es referente del fútbol mexicano.',
      'México ha llegado a cuartos de final en 6 ocasiones sin pasar nunca de esa ronda.',
      'El sector automotriz de México exporta más autos que Alemania a EE.UU.',
      'México tiene las reservas internacionales más altas de América Latina después de Brasil.',
    ]
  },
  {
    id:'usa', flag:'🇺🇸', name:'Estados Unidos', grupo:'D',
    fifa:11, elo:1920, coach:'Gregg Berhalter', system:'4-3-3',
    captain:'Christian Pulisic', valor:'€420M', edadProm:25.3,
    mundiales:11, mejor:'3er puesto (1930)', titulos:0, golesXp:1.3,
    v:8, e:4, d:4, probClasif:74, probCampeon:4,
    jugadorMasValioso:'Christian Pulisic (€45M)',
    golesAnotados:1.4, golesRecibidos:1.0,
    jugadores:[
      {pos:'GK',name:'M. Turner',club:'Arsenal',val:'€12M'},
      {pos:'DEF',name:'S. McKennie',club:'Juventus',val:'€20M'},
      {pos:'MED',name:'T. Adams',club:'Southampton',val:'€18M'},
      {pos:'MED',name:'Y. Musah',club:'AC Milan',val:'€30M'},
      {pos:'DEL',name:'C. Pulisic',club:'AC Milan',val:'€45M'},
      {pos:'DEL',name:'F. Weah',club:'Juventus',val:'€25M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Turner',gk:true},
        {x:12,y:68,name:'Dest'},{x:35,y:68,name:'Richards'},{x:65,y:68,name:'Ream'},{x:88,y:68,name:'Robinson'},
        {x:22,y:46,name:'Adams'},{x:50,y:42,name:'McKennie'},{x:78,y:46,name:'Musah'},
        {x:18,y:16,name:'Weah'},{x:50,y:10,name:'Pulisic'},{x:82,y:16,name:'Reyna'},
      ]
    },
    econ:{
      poblacion:'334M', pib:'$27T', pibPerCapita:'$80.000',
      reservas:'$760B', inflacion:'3.4%', deudaPib:'123%',
      tipoCambio:'—', riesgoPais:'0 pb (referencia)',
      exportPrinc:'Tecnología, servicios, petróleo', importPrinc:'Electrónica, autos',
    },
    metricas:{
      pibXjugador:'$1.04T', pibXgol:'$45B',
      valorPlantelPib:'0.002%', reservasXjugador:'$29.2B', rankEco:1, rankFifa:11, diffRank:10,
    },
    curiosidades:[
      'EE.UU. es la mayor economía del mundo con un PIB de $27 billones.',
      'Co-organiza el Mundial 2026 junto a México y Canadá.',
      'El fútbol es el 3er deporte más practicado pero solo el 6to más visto en EE.UU.',
      'Pulisic fue el primer americano en ganar la Champions League (Chelsea 2021).',
      'Las reservas de EE.UU. ($760B) son las más altas de todos los países clasificados.',
      'La MLS ha triplicado su audiencia desde que Messi fichó por el Inter Miami.',
    ]
  },
  {
    id:'jpn', flag:'🇯🇵', name:'Japón', grupo:'F',
    fifa:17, elo:1895, coach:'Hajime Moriyasu', system:'4-2-3-1',
    captain:'Maya Yoshida', valor:'€320M', edadProm:26.2,
    mundiales:8, mejor:'Octavos de final', titulos:0, golesXp:1.5,
    v:8, e:3, d:5, probClasif:66, probCampeon:2,
    jugadorMasValioso:'Takefusa Kubo (€40M)',
    golesAnotados:1.5, golesRecibidos:1.1,
    jugadores:[
      {pos:'GK',name:'S. Gonda',club:'Sint-Truiden',val:'€2M'},
      {pos:'DEF',name:'M. Yoshida',club:'Shabab Al-Ahli',val:'€1M'},
      {pos:'MED',name:'W. Endo',club:'Liverpool',val:'€20M'},
      {pos:'MED',name:'T. Kubo',club:'Real Sociedad',val:'€40M'},
      {pos:'DEL',name:'A. Mitoma',club:'Brighton',val:'€45M'},
      {pos:'DEL',name:'K. Ueda',club:'Feyenoord',val:'€25M'},
    ],
    tactico:{
      esquema:'4-2-3-1',
      posiciones:[
        {x:50,y:88,name:'Gonda',gk:true},
        {x:12,y:68,name:'Sugawara'},{x:35,y:68,name:'Itakura'},{x:65,y:68,name:'Yoshida'},{x:88,y:68,name:'Nagatomo'},
        {x:35,y:50,name:'Endo'},{x:65,y:50,name:'Tanaka'},
        {x:18,y:28,name:'Mitoma'},{x:50,y:28,name:'Kubo'},{x:82,y:28,name:'Doan'},
        {x:50,y:12,name:'Ueda'},
      ]
    },
    econ:{
      poblacion:'124M', pib:'$4.2T', pibPerCapita:'$34.000',
      reservas:'$1.2T', inflacion:'2.8%', deudaPib:'254%',
      tipoCambio:'1 USD = 150 JPY', riesgoPais:'15 pb',
      exportPrinc:'Autos, electrónica, maquinaria', importPrinc:'Energía, alimentos',
    },
    metricas:{
      pibXjugador:'$161B', pibXgol:'$7.5B',
      valorPlantelPib:'0.008%', reservasXjugador:'$46B', rankEco:4, rankFifa:17, diffRank:13,
    },
    curiosidades:[
      'Japón tiene las mayores reservas internacionales del mundo ($1.2 billones).',
      'La deuda pública japonesa (254% PIB) es la más alta de todos los clasificados.',
      'En Qatar 2022, Japón eliminó a Alemania y España en fase de grupos.',
      'La esperanza de vida en Japón (84 años) es la más alta entre todos los países clasificados.',
      'El "Blue Samurai" es la única selección asiática que ha derrotado a 4 campeones mundiales.',
      'Sony, Toyota y Nintendo hacen de Japón la potencia cultural y tecnológica de Asia.',
    ]
  },
  {
    id:'col', flag:'🇨🇴', name:'Colombia', grupo:'K',
    fifa:9, elo:1960, coach:'Néstor Lorenzo', system:'4-3-3',
    captain:'Radamel Falcao', valor:'€520M', edadProm:26.8,
    mundiales:7, mejor:'Cuartos de final', titulos:0, golesXp:1.6,
    v:9, e:3, d:4, probClasif:76, probCampeon:5,
    jugadorMasValioso:'Luis Díaz (€70M)',
    golesAnotados:1.7, golesRecibidos:0.9,
    jugadores:[
      {pos:'GK',name:'D. Ospina',club:'Al-Qadsiah',val:'€3M'},
      {pos:'DEF',name:'D. Sánchez',club:'Juventus',val:'€20M'},
      {pos:'MED',name:'J. Lerma',club:'Crystal Palace',val:'€20M'},
      {pos:'MED',name:'J. Cuadrado',club:'Inter',val:'€5M'},
      {pos:'DEL',name:'L. Díaz',club:'Liverpool',val:'€70M'},
      {pos:'DEL',name:'R. Falcao',club:'Rayo Vallecano',val:'€1M'},
    ],
    tactico:{
      esquema:'4-3-3',
      posiciones:[
        {x:50,y:88,name:'Ospina',gk:true},
        {x:12,y:68,name:'Mojica'},{x:35,y:68,name:'Mina'},{x:65,y:68,name:'D.Sánchez'},{x:88,y:68,name:'Muñoz'},
        {x:22,y:46,name:'Lerma'},{x:50,y:42,name:'Uribe'},{x:78,y:46,name:'Cuadrado'},
        {x:18,y:16,name:'L.Díaz'},{x:50,y:10,name:'Falcao'},{x:82,y:16,name:'Carrascal'},
      ]
    },
    econ:{
      poblacion:'52M', pib:'$343B', pibPerCapita:'$6.600',
      reservas:'$59B', inflacion:'9.3%', deudaPib:'56%',
      tipoCambio:'1 USD = 3.900 COP', riesgoPais:'220 pb',
      exportPrinc:'Petróleo, café, carbón', importPrinc:'Maquinaria, químicos',
    },
    metricas:{
      pibXjugador:'$13.2B', pibXgol:'$2.8B',
      valorPlantelPib:'0.15%', reservasXjugador:'$2.27B', rankEco:43, rankFifa:9, diffRank:34,
    },
    curiosidades:[
      'Colombia produce el 15% del café de calidad mundial y es el 3ro mayor exportador.',
      'Luis Díaz nació en La Guajira, la región más remota y con más pobreza de Colombia.',
      'Colombia fue finalista de la Copa América 2024, su mejor resultado en décadas.',
      'El PIB colombiano ha crecido más que el promedio latinoamericano en los últimos 10 años.',
      'Falcao fue el máximo goleador en la historia de clasificaciones sudamericanas.',
      'Bogotá es la capital más alta del mundo entre los países clasificados (2.640 msnm).',
    ]
  }
];
