'use client';

import { useMemo } from 'react';
import { useGame } from '@/hooks/useGame';
import { HONOR_DEFS } from '@/data/honores';
import { statsV2 } from '@/lib/scoring';
import { computeHonores } from '@/lib/honores';
import { Button } from '@/components/ui/button';

/**
 * Certificate modal — shows the funny "HONORES" diploma.
 * Gold border for serious honores, red border for the ironic/funny ones.
 */
export function CertModal() {
  const key = useGame((s) => s.certHonorKey);
  const close = useGame((s) => s.closeCert);
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const honores = useGame((s) => s.auditLogs); // not used, just to trigger re-render
  void honores;

  const data = useMemo(() => {
    if (!key) return null;
    const def = HONOR_DEFS.find((h) => h.key === key);
    if (!def) return null;
    // Re-compute the dynamic honor to get winner + desc + stat
    const list = computeHonores(S, PREDS);
    const dyn = list.find((h) => h.key === key);
    if (!dyn || !dyn.winner) return null;
    const st = statsV2(dyn.winner, S, PREDS);
    const funny = !!def.funny;
    return {
      def,
      dyn,
      st,
      funny,
      ptsLine: funny
        ? (dyn.stat as string).toUpperCase()
        : `${st.p} PUNTOS · ${st.ex} EXACTOS`,
      dateLabel: new Date().toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
  }, [key, S, PREDS]);

  if (!key || !data) return null;

  const { def, dyn, ptsLine, dateLabel, funny } = data;
  const borderColor = funny ? 'var(--fire)' : 'var(--gold)';
  const boxShadow = funny
    ? '0 0 60px rgba(255,79,106,.22)'
    : '0 0 60px rgba(245,200,66,.22)';

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,.85)', backdropFilter: 'blur(10px)' }}
      onClick={close}
    >
      <div
        className="relative w-full max-w-[440px] rounded-3xl p-8 text-center"
        style={{
          background: '#050d1a',
          border: `2px solid ${borderColor}`,
          boxShadow,
          animation: 'certIn .4s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <style>{`@keyframes certIn{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}`}</style>

        {/* Corner brackets */}
        {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
          <span
            key={corner}
            className="absolute"
            style={{
              width: 40,
              height: 40,
              borderColor,
              borderStyle: 'solid',
              top: corner.startsWith('t') ? 10 : undefined,
              bottom: corner.startsWith('b') ? 10 : undefined,
              left: corner.endsWith('l') ? 10 : undefined,
              right: corner.endsWith('r') ? 10 : undefined,
              borderWidth:
                corner === 'tl'
                  ? '2px 0 0 2px'
                  : corner === 'tr'
                  ? '2px 2px 0 0'
                  : corner === 'bl'
                  ? '0 0 2px 2px'
                  : '0 2px 2px 0',
              borderRadius:
                corner === 'tl'
                  ? '6px 0 0 0'
                  : corner === 'tr'
                  ? '0 6px 0 0'
                  : corner === 'bl'
                  ? '0 0 0 6px'
                  : '0 0 6px 0',
            }}
          />
        ))}

        <button
          onClick={close}
          className="absolute top-3 right-4 text-xl text-muted-ink hover:text-foreground"
          aria-label="Cerrar certificado"
        >
          ✕
        </button>

        <div className="font-display text-[11px] tracking-[3px] text-muted-ink mb-1">
          SUPER MUNDIAL 2026 — EL EMPERADOR
        </div>
        <div className="font-display text-[15px] tracking-[2px] text-[var(--neon)] mb-3">
          ✦ CERTIFICADO DE HONOR ✦
        </div>

        <div className="text-6xl mb-2.5">{def.emoji}</div>

        <div className="font-display text-3xl tracking-wider text-gold-metallic mb-1.5">
          {def.title}
        </div>
        <div className="font-display text-4xl tracking-wider mb-2">
          {dyn.winner?.toUpperCase()}
        </div>
        <div className="text-xs text-muted-ink mb-4 leading-relaxed">{dyn.desc}</div>

        <div
          className="inline-block font-display text-lg px-4 py-2 mb-4"
          style={{
            background: 'rgba(245,200,66,.1)',
            border: '1px solid rgba(245,200,66,.3)',
            borderRadius: 10,
            color: 'var(--gold)',
          }}
        >
          {ptsLine}
        </div>

        <div className="text-[10px] text-muted-ink mb-1">{`Mundial 2026 · ${dateLabel}`}</div>
        <div className="text-[10px] text-muted-ink/70 italic mb-4 max-w-[360px] mx-auto leading-relaxed">
          Emitido por: {def.certFooter}.{' '}
          {funny
            ? 'Este diploma no tiene valor comercial, apenas moral. Y poco.'
            : 'Válido para presumption de conocimiento futbolístico en reuniones sociales.'}
        </div>

        <Button
          onClick={close}
          className="w-full"
          style={{
            background: 'linear-gradient(135deg, #f5c842, #c9902a)',
            color: '#1a0e00',
          }}
        >
          🏆 Cerrar certificado
        </Button>
      </div>
    </div>
  );
}
