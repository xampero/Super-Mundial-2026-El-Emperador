'use client';

import { useState } from 'react';
import { useGame } from '@/hooks/useGame';
import { statsV2, calcPozo } from '@/lib/scoring';
import { Button } from '@/components/ui/button';

export function RulesSection() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const [wspOut, setWspOut] = useState('');
  const [copied, setCopied] = useState(false);

  const generateWSP = () => {
    if (!S.players.length) return;
    const list = (S.players || [])
      .map((p) => ({ name: p, ...statsV2(p, S, PREDS) }))
      .sort((a, b) => b.p - a.p);
    const pozo = calcPozo(S);
    const medals = ['🥇', '🥈', '🥉'];
    let msg = '🏆 *JUEGO MUNDIAL 2026*\n📊 Tabla actualizada\n\n';
    list.forEach((s, i) => {
      msg += `${medals[i] || `${i + 1}.`} *${s.name}* — ${s.p} pts (${s.ex} exactos)\n`;
    });
    if (pozo.total > 0) {
      msg += `\n💰 Pozo: Bs ${pozo.total.toLocaleString()} · 1ro: Bs ${pozo.p1.toLocaleString()} · 2do: Bs ${pozo.p2.toLocaleString()} · 3ro: Bs ${pozo.p3.toLocaleString()}`;
    }
    const played = Object.values({ ...(S.gM || {}), ...(S.eM || {}) }).filter((m) => m.g1 !== '').length;
    msg += `\n\n⚽ Partidos jugados: ${played}/104\n_5pts exacto · 3pts misma diferencia · 1pt ganador_`;
    setWspOut(msg);
  };

  const copyWSP = () => {
    if (!wspOut) return;
    navigator.clipboard?.writeText(wspOut).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="pt-1 pb-6">
      <SectionTitle>Sistema de puntuación</SectionTitle>
      <RulesCard>
        <RuleRow pts="5" label="pts" txt="Resultado exacto">
          Predijiste 2-1 y terminó 2-1 ✅
        </RuleRow>
        <RuleRow pts="3" label="pts" txt="Ganador correcto + misma diferencia de goles">
          Predijiste 2-0, terminó 3-1 (ambos +2) ✅
        </RuleRow>
        <RuleRow pts="1" label="pt" txt="Solo el ganador o empate correcto">
          Predijiste 1-0, terminó 3-0 ✅ ganador
        </RuleRow>
        <RuleRow pts="0" label="pts" txt="No acertaste el ganador" danger>
          ¡Próximo partido con más suerte!
        </RuleRow>
      </RulesCard>

      <SectionTitle>Fase Eliminatoria — Multiplicadores</SectionTitle>
      <RulesCard>
        <RuleRow pts="×2" txt="Octavos de final (32avos y Octavos)" />
        <RuleRow pts="×3" txt="Cuartos de final" />
        <RuleRow pts="×4" txt="Semifinales" />
        <RuleRow pts="×5" txt="Gran Final 🏆" />
      </RulesCard>

      <SectionTitle>Distribución del Pozo</SectionTitle>
      <RulesCard>
        <RuleRow pts="50%" label="1ro" txt="El ganador de la tabla se lleva la mitad del pozo." gold />
        <RuleRow pts="30%" label="2do" txt="El subcampeón recibe el 30% del pozo." silver />
        <RuleRow pts="20%" label="3ro" txt="El tercer clasificado recibe el 20% del pozo." bronze />
      </RulesCard>

      <SectionTitle>Privacidad de predicciones</SectionTitle>
      <RulesCard>
        <div className="text-xs text-foreground leading-relaxed">
          <p className="mb-1.5">
            🔒 Antes de que se juegue un partido, solo puedes ver si alguien ya cargó su predicción (<span style={{ color: 'var(--pitch-green)' }}>✓ listo</span>) pero no el marcador exacto.
          </p>
          <p className="mb-1.5">
            🏁 Una vez cargado el resultado, se revelan todas las predicciones con su puntaje.
          </p>
          <p className="mb-1.5">✏️ Solo puedes editar tus propias predicciones.</p>
          <p>👑 Solo el EMPERADOR puede cargar resultados y configurar el pozo.</p>
        </div>
      </RulesCard>

      <SectionTitle>Compartir por WhatsApp</SectionTitle>
      <Button
        onClick={generateWSP}
        style={{ background: 'linear-gradient(135deg, var(--neon), var(--violet))', color: '#fff' }}
      >
        📲 Generar tabla para WhatsApp
      </Button>
      {wspOut && (
        <>
          <pre
            className="mt-2.5 rounded-lg p-3 text-xs text-foreground whitespace-pre-wrap font-mono-jet leading-relaxed max-h-[200px] overflow-y-auto scroll-slim"
            style={{ background: '#030810', border: '1px solid var(--edge)' }}
          >
            {wspOut}
          </pre>
          <Button
            onClick={copyWSP}
            variant="outline"
            className="mt-2"
            style={{
              background: 'rgba(0,255,157,.12)',
              border: '1px solid rgba(0,255,157,.3)',
              color: 'var(--pitch-green)',
            }}
          >
            {copied ? '¡Copiado! ✓' : '📋 Copiar texto'}
          </Button>
        </>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-display text-xl tracking-wider text-[var(--gold)] mb-3.5 mt-1">
      {children}
    </div>
  );
}

function RulesCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-3.5 mb-3.5"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      {children}
    </div>
  );
}

function RuleRow({
  pts,
  label,
  txt,
  children,
  danger,
  gold,
  silver,
  bronze,
}: {
  pts: string;
  label?: string;
  txt: string;
  children?: React.ReactNode;
  danger?: boolean;
  gold?: boolean;
  silver?: boolean;
  bronze?: boolean;
}) {
  const numColor = danger
    ? 'var(--fire)'
    : gold
    ? 'var(--gold)'
    : silver
    ? 'var(--silver)'
    : bronze
    ? 'var(--bronze)'
    : 'var(--gold-2)';
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-[rgba(30,58,95,.4)] last:border-b-0">
      <div className="min-w-[48px] text-center">
        <div className="font-display text-3xl" style={{ color: numColor }}>
          {pts}
        </div>
        {label && <div className="text-[10px] text-muted-ink">{label}</div>}
      </div>
      <div className="text-xs text-foreground pt-1">
        {txt}
        {children && (
          <em className="block not-italic text-[11px] text-muted-ink mt-0.5">{children}</em>
        )}
      </div>
    </div>
  );
}
