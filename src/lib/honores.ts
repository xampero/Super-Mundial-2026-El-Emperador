// Dynamic honor computation — combines the static HONOR_DEFS (funny text)
// with the live player stats to determine each honor's winner + description.

import type { GameState, Predictions, Honor } from './types';
import { statsV2, pts } from './scoring';
import { HONOR_DEFS } from '@/data/honores';

export function computeHonores(S: GameState, PREDS: Predictions): Honor[] {
  const players = S.players || [];
  if (!players.length) return [];

  const list = players.map((p) => ({ name: p, ...statsV2(p, S, PREDS) }));
  const allM: Record<string, any> = { ...(S.gM || {}), ...(S.eM || {}) };
  const out: Record<string, Honor> = {};

  // Helper to find static def
  const def = (key: string) => HONOR_DEFS.find((h) => h.key === key)!;

  // 1. SNIPER — más exactos
  const sniper = list.reduce((a, b) => (b.ex > a.ex ? b : a), list[0]);
  out.sniper = {
    key: 'sniper',
    emoji: def('sniper').emoji,
    title: def('sniper').title,
    winner: sniper.ex > 0 ? sniper.name : null,
    desc: `Más resultados exactos. Récord: ${sniper.ex} exactos. ${def('sniper').shortDesc}`,
    stat: `${sniper.ex} exactos`,
    cls: def('sniper').cls,
  };

  // 2. RACHA — mayor racha activa
  const racha = list.reduce((a, b) => (b.consec > a.consec ? b : a), list[0]);
  out.racha = {
    key: 'racha',
    emoji: def('racha').emoji,
    title: def('racha').title,
    winner: racha.consec > 0 ? racha.name : null,
    desc: `Mayor racha activa de aciertos. Racha: ${racha.consec} partidos. ${def('racha').shortDesc}`,
    stat: `${racha.consec} seguidos`,
    cls: def('racha').cls,
  };

  // 3. CONSISTENTE — mayor % exactos (mín 5 preds)
  const cons = list.filter((p) => p.played >= 5).sort((a, b) => b.pct - a.pct)[0];
  out.cons = {
    key: 'cons',
    emoji: def('cons').emoji,
    title: def('cons').title,
    winner: cons ? cons.name : null,
    desc: `Mayor % de aciertos (mín 5 predicciones). Récord: ${cons?.pct || 0}%. ${def('cons').shortDesc}`,
    stat: `${cons?.pct || 0}%`,
    cls: def('cons').cls,
  };

  // 4. MÁQUINA DE GRUPOS — más pts en fase de grupos
  const grpPts = players.map((p) => {
    let pp = 0;
    Object.entries(S.gM || {}).forEach(([mid, m]) => {
      if (m.g1 === '') return;
      const pred = (PREDS[p] || {})[mid];
      if (!pred) return;
      const v = pts(mid, pred, m.g1, m.g2);
      if (v !== null) pp += v;
    });
    return { name: p, pp };
  });
  const maquina = grpPts.sort((a, b) => b.pp - a.pp)[0];
  out.maquina = {
    key: 'maquina',
    emoji: def('maquina').emoji,
    title: def('maquina').title,
    winner: maquina && maquina.pp > 0 ? maquina.name : null,
    desc: `Más puntos en Fase de Grupos. Récord: ${maquina?.pp || 0} pts. ${def('maquina').shortDesc}`,
    stat: `${maquina?.pp || 0} pts`,
    cls: def('maquina').cls,
  };

  // 5. VIDENTE — más pts en eliminatorias
  const elimPts = players.map((p) => {
    let ep = 0;
    Object.entries(S.eM || {}).forEach(([mid, m]) => {
      if (m.g1 === '') return;
      const pred = (PREDS[p] || {})[mid];
      if (!pred) return;
      const v = pts(mid, pred, m.g1, m.g2);
      if (v !== null) ep += v;
    });
    return { name: p, ep };
  });
  const vidente = elimPts.sort((a, b) => b.ep - a.ep)[0];
  out.vidente = {
    key: 'vidente',
    emoji: def('vidente').emoji,
    title: def('vidente').title,
    winner: vidente && vidente.ep > 0 ? vidente.name : null,
    desc: `Más puntos en Eliminatorias. Récord: ${vidente?.ep || 0} pts. ${def('vidente').shortDesc}`,
    stat: `${vidente?.ep || 0} pts`,
    cls: def('vidente').cls,
  };

  // 6. INCOMPRENDIDO — top 3 con menos exactos
  const sorted = list.slice().sort((a, b) => b.p - a.p);
  const top3 = sorted.slice(0, 3);
  const incomp = top3.length ? top3.reduce((a, b) => (b.ex < a.ex ? b : a), top3[0]) : null;
  out.incomp = {
    key: 'incomp',
    emoji: def('incomp').emoji,
    title: def('incomp').title,
    winner: incomp && incomp.p > 0 ? incomp.name : null,
    desc: `Top 3 con menos exactos. Gana sin clavar el marcador. ${def('incomp').shortDesc}`,
    stat: incomp ? `${incomp.p}pts, ${incomp.ex} exactos` : '',
    cls: def('incomp').cls,
    funny: true,
  };

  // 7. FAROLERO — peor puntuación
  const colero = list.slice().sort((a, b) => a.p - b.p)[0];
  out.colero = {
    key: 'colero',
    emoji: def('colero').emoji,
    title: def('colero').title,
    winner: colero && colero.played > 0 ? colero.name : null,
    desc: `El que peor le fue en el torneo. Honestidad brutal: ${colero?.p || 0} pts en ${colero?.played || 0} predicciones. ¡Próximo Mundial!`,
    stat: `${colero?.p || 0} pts`,
    cls: def('colero').cls,
    funny: true,
  };

  // 8. OPTIMISTA — marcadores más amplios (mayor avg de goles)
  const optimistScores = players.map((p) => {
    let sum = 0,
      cnt = 0;
    Object.values(PREDS[p] || {}).forEach((pred) => {
      if (pred && pred.g1 !== undefined && pred.g2 !== undefined) {
        sum += +pred.g1 + +pred.g2;
        cnt++;
      }
    });
    return { name: p, avg: cnt > 0 ? sum / cnt : 0, total: sum, cnt };
  });
  const optimista = optimistScores
    .filter((p) => p.cnt >= 5)
    .sort((a, b) => b.avg - a.avg)[0];
  out.optimista = {
    key: 'optimista',
    emoji: def('optimista').emoji,
    title: def('optimista').title,
    winner: optimista ? optimista.name : null,
    desc: `Apostó por los marcadores más amplios. Promedio de ${optimista ? optimista.avg.toFixed(1) : 0} goles por partido. ${def('optimista').shortDesc}`,
    stat: `${optimista ? optimista.avg.toFixed(1) : 0} goles/partido`,
    cls: def('optimista').cls,
    funny: true,
  };

  // 9. EMPATERO — más empates apostados
  const empateros = players.map((p) => {
    let ties = 0;
    Object.values(PREDS[p] || {}).forEach((pred) => {
      if (pred && +pred.g1 === +pred.g2) ties++;
    });
    return { name: p, ties };
  });
  const empatero = empateros.filter((p) => p.ties > 0).sort((a, b) => b.ties - a.ties)[0];
  out.empatero = {
    key: 'empatero',
    emoji: def('empatero').emoji,
    title: def('empatero').title,
    winner: empatero && empatero.ties > 0 ? empatero.name : null,
    desc: `El más indeciso: apostó ${empatero?.ties || 0} empates. ${def('empatero').shortDesc}`,
    stat: `${empatero?.ties || 0} empates apostados`,
    cls: def('empatero').cls,
    funny: true,
  };

  // 10. KAMIKAZE — más preds con 6+ goles totales
  const kamikazePlayers = players.map((p) => {
    let locos = 0;
    Object.values(PREDS[p] || {}).forEach((pred) => {
      if (pred && +pred.g1 + +pred.g2 >= 6) locos++;
    });
    return { name: p, locos };
  });
  const kamikaze = kamikazePlayers
    .filter((p) => p.locos > 0)
    .sort((a, b) => b.locos - a.locos)[0];
  out.kamikaze = {
    key: 'kamikaze',
    emoji: def('kamikaze').emoji,
    title: def('kamikaze').title,
    winner: kamikaze && kamikaze.locos > 0 ? kamikaze.name : null,
    desc: `Apostó ${kamikaze?.locos || 0} partidos con 6 o más goles totales. ${def('kamikaze').shortDesc}`,
    stat: `${kamikaze?.locos || 0} goleadas apostadas`,
    cls: def('kamikaze').cls,
    funny: true,
  };

  // 11. DORMIDO — menos predicciones cargadas
  const played2 = Object.values(allM).filter((m) => m.g1 !== '').length;
  const dormidos = players
    .map((p) => ({ name: p, played: statsV2(p, S, PREDS).played }))
    .filter((p) => played2 > 0);
  const dormido = dormidos.sort((a, b) => a.played - b.played)[0];
  out.dormido = {
    key: 'dormido',
    emoji: def('dormido').emoji,
    title: def('dormido').title,
    winner: dormido && played2 > 0 ? dormido.name : null,
    desc: `Solo cargó ${dormido?.played || 0} predicciones de ${played2} partidos jugados. ${def('dormido').shortDesc}`,
    stat: `${dormido?.played || 0}/${played2} predicciones`,
    cls: def('dormido').cls,
    funny: true,
  };

  // 12. CASADO CON EL LOCAL — más predicciones apostando por el local (g1 > g2)
  const localistas = players.map((p) => {
    let cnt = 0;
    Object.values(PREDS[p] || {}).forEach((pred) => {
      if (pred && +pred.g1 > +pred.g2) cnt++;
    });
    return { name: p, cnt };
  });
  const local = localistas.filter((p) => p.cnt > 0).sort((a, b) => b.cnt - a.cnt)[0];
  out.local = {
    key: 'local',
    emoji: def('local').emoji,
    title: def('local').title,
    winner: local && local.cnt > 0 ? local.name : null,
    desc: `Apostó por el equipo local en ${local?.cnt || 0} partidos. ${def('local').shortDesc}`,
    stat: `${local?.cnt || 0} apuestas por el local`,
    cls: def('local').cls,
    funny: true,
  };

  // 13. ESPERANZA ROTA — mayor racha de partidos fallidos seguidos (ceros consecutivos)
  const corazones = players
    .map((p) => {
      const preds = PREDS[p] || {};
      // Build ordered list of finished matches this player predicted
      const done = Object.entries(allM)
        .filter(([, m]) => m.g1 !== '')
        .map(([mid, m]) => ({ mid, m, pred: preds[mid] }))
        .filter((x) => x.pred);
      // Sort by date (approx — use matchDay from schedule order, fallback to id)
      done.sort((a, b) => a.mid.localeCompare(b.mid));
      let curRacha = 0;
      let maxRacha = 0;
      done.forEach(({ mid, m, pred }) => {
        const v = pts(mid, pred, m.g1, m.g2);
        if (v === null) return;
        if (v < 1) {
          curRacha++;
          if (curRacha > maxRacha) maxRacha = curRacha;
        } else {
          curRacha = 0;
        }
      });
      return { name: p, maxRacha };
    })
    .filter((p) => p.maxRacha > 0);
  const corazon = corazones.sort((a, b) => b.maxRacha - a.maxRacha)[0];
  out.corazon = {
    key: 'corazon',
    emoji: def('corazon').emoji,
    title: def('corazon').title,
    winner: corazon && corazon.maxRacha > 0 ? corazon.name : null,
    desc: `Mayor racha de partidos fallidos seguidos: ${corazon?.maxRacha || 0}. ${def('corazon').shortDesc}`,
    stat: `${corazon?.maxRacha || 0} partidos fallados al hilo`,
    cls: def('corazon').cls,
    funny: true,
  };

  // 14. VISITANTE PROFESIONAL — más predicciones apostando por el visitante (g2 > g1)
  const visitantes = players.map((p) => {
    let cnt = 0;
    Object.values(PREDS[p] || {}).forEach((pred) => {
      if (pred && +pred.g2 > +pred.g1) cnt++;
    });
    return { name: p, cnt };
  });
  const visitante = visitantes.filter((p) => p.cnt > 0).sort((a, b) => b.cnt - a.cnt)[0];
  out.visitante = {
    key: 'visitante',
    emoji: def('visitante').emoji,
    title: def('visitante').title,
    winner: visitante && visitante.cnt > 0 ? visitante.name : null,
    desc: `Apostó por el visitante en ${visitante?.cnt || 0} partidos. ${def('visitante').shortDesc}`,
    stat: `${visitante?.cnt || 0} apuestas por el visitante`,
    cls: def('visitante').cls,
    funny: true,
  };

  // Preserve the order from HONOR_DEFS
  return HONOR_DEFS.map((h) => out[h.key]).filter(Boolean);
}
