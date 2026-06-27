'use client'

import { useEffect, useRef, useState, type RefObject, type ReactNode } from 'react'
import { TEAMS_DATA, type TeamData } from '@/data/teams'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// ───────────────────────────────────────────────────────────
// Local helpers
// ───────────────────────────────────────────────────────────

/** Pick the FUT card class for a team based on its FIFA ranking. */
function teamCardClass(fifa: number): string {
  if (fifa <= 10) return 'fut-card-gold'
  if (fifa <= 30) return 'fut-card-silver'
  return 'fut-card-bronze'
}

/** Color for the recent form (V/E/D) stat card based on win count. */
function winsColor(v: number): string {
  if (v >= 10) return 'var(--pitch-green)'
  if (v >= 7) return 'var(--neon)'
  return 'var(--muted-ink)'
}

/** Color for the diffRank metric (positive = better than economic rank). */
function diffRankColor(diff: number): string {
  if (diff > 0) return 'var(--pitch-green)'
  if (diff < 0) return 'var(--fire)'
  return 'var(--muted-ink)'
}

/** Player initials — first 3 letters of the first name part, uppercase. */
function playerInitials(name: string): string {
  return name.split(/[ .]/)[0].substring(0, 3).toUpperCase()
}

/** Clamp a percentage value to the [0, 100] range. */
function clampPct(v: number): number {
  return Math.max(0, Math.min(100, v))
}

/**
 * Render the tactical field onto the canvas.
 * Faithful port of `drawField(t)` from the original HTML (lines 2204–2307).
 */
function drawField(canvas: HTMLCanvasElement, t: TeamData) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)

  // Grass background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#0a2e0a')
  grad.addColorStop(0.5, '#0d380d')
  grad.addColorStop(1, '#0a2e0a')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.roundRect(0, 0, W, H, 12)
  ctx.fill()

  // Grass stripes
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,.025)' : 'transparent'
    ctx.fillRect(0, i * (H / 8), W, H / 8)
  }

  // White pitch lines
  ctx.strokeStyle = 'rgba(255,255,255,.45)'
  ctx.lineWidth = 1.5

  // Outer boundary
  ctx.strokeRect(20, 20, W - 40, H - 40)

  // Halfway line
  ctx.beginPath()
  ctx.moveTo(20, H / 2)
  ctx.lineTo(W - 20, H / 2)
  ctx.stroke()

  // Center circle + spot
  ctx.beginPath()
  ctx.arc(W / 2, H / 2, 40, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W / 2, H / 2, 3, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255,255,255,.6)'
  ctx.fill()

  // Penalty boxes (big)
  const aw = W * 0.55
  const ah = H * 0.16
  ctx.strokeRect((W - aw) / 2, H - 20 - ah, aw, ah)
  ctx.strokeRect((W - aw) / 2, 20, aw, ah)

  // Goal areas (small)
  const sw = W * 0.3
  const sh = H * 0.08
  ctx.strokeRect((W - sw) / 2, H - 20 - sh, sw, sh)
  ctx.strokeRect((W - sw) / 2, 20, sw, sh)

  // Penalty spots
  ctx.beginPath()
  ctx.arc(W / 2, H - 20 - H * 0.22, 3, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255,255,255,.5)'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(W / 2, 20 + H * 0.22, 3, 0, Math.PI * 2)
  ctx.fill()

  // Penalty arcs
  ctx.beginPath()
  ctx.arc(W / 2, H - 20 - H * 0.22, 40, Math.PI, 0)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(W / 2, 20 + H * 0.22, 40, 0, Math.PI)
  ctx.stroke()

  // Goals
  const gw = W * 0.18
  ctx.strokeStyle = 'rgba(255,255,255,.6)'
  ctx.strokeRect((W - gw) / 2, H - 20, gw, 14)
  ctx.strokeRect((W - gw) / 2, 6, gw, 14)

  // Players
  t.tactico.posiciones.forEach((p) => {
    const px = (p.x / 100) * W
    const py = (p.y / 100) * H
    const r = 18

    // Outer glow circle
    ctx.beginPath()
    ctx.arc(px, py, r + 2, 0, Math.PI * 2)
    ctx.fillStyle = p.gk ? 'rgba(245,200,66,.2)' : 'rgba(0,220,255,.15)'
    ctx.fill()

    // Inner circle
    ctx.beginPath()
    ctx.arc(px, py, r, 0, Math.PI * 2)
    ctx.fillStyle = p.gk ? 'rgba(245,200,66,.35)' : 'rgba(0,220,255,.28)'
    ctx.fill()
    ctx.strokeStyle = p.gk ? '#f5c842' : '#00dcff'
    ctx.lineWidth = 2
    ctx.stroke()

    // Initials inside the dot
    ctx.fillStyle = p.gk ? '#f5c842' : '#00dcff'
    ctx.font = 'bold 9px "DM Sans", system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(playerInitials(p.name), px, py)

    // Full name label below with dark background plate
    ctx.font = '7.5px "DM Sans", system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const nameW = ctx.measureText(p.name).width + 6
    ctx.fillStyle = 'rgba(4,8,14,.8)'
    ctx.fillRect(px - nameW / 2, py + r + 2, nameW, 11)
    ctx.fillStyle = 'rgba(255,255,255,.9)'
    ctx.fillText(p.name, px, py + r + 3)
  })
}

// ───────────────────────────────────────────────────────────
// Small presentational sub-components
// ───────────────────────────────────────────────────────────

function StatCard({
  value,
  label,
  sub,
  color,
}: {
  value: string
  label: string
  sub?: string
  color: string
}) {
  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-1"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      <div className="font-display text-2xl leading-none" style={{ color }}>
        {value}
      </div>
      <div
        className="text-[10px] font-semibold uppercase tracking-wide"
        style={{ color: 'var(--muted-ink)' }}
      >
        {label}
      </div>
      {sub && (
        <div className="text-[10px] leading-tight" style={{ color: 'var(--muted-ink)' }}>
          {sub}
        </div>
      )}
    </div>
  )
}

function SectionPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      className="rounded-2xl p-4 mt-4"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      <h3
        className="font-display text-xl mb-3"
        style={{ color: 'var(--gold)', letterSpacing: '0.05em' }}
      >
        {title}
      </h3>
      {children}
    </section>
  )
}

function ProbRow({
  label,
  pct,
  gradient,
  display,
}: {
  label: string
  pct: number
  gradient: string
  display: string
}) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div
        className="text-xs font-semibold flex-shrink-0 w-40"
        style={{ color: 'var(--muted-ink)' }}
      >
        {label}
      </div>
      <div
        className="flex-1 rounded-full overflow-hidden"
        style={{ height: 8, background: 'rgba(0,0,0,0.4)', border: '1px solid var(--edge)' }}
      >
        <div
          style={{
            width: `${clampPct(pct)}%`,
            height: '100%',
            background: gradient,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
      <div
        className="text-xs font-mono-jet font-bold w-12 text-right"
        style={{ color: 'var(--foreground)' }}
      >
        {display}
      </div>
    </div>
  )
}

function ChartRow({
  label,
  pct,
  color,
  value,
}: {
  label: string
  pct: number
  color: string
  value: number
}) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <div
        className="text-[11px] font-semibold w-20 flex-shrink-0"
        style={{ color: 'var(--muted-ink)' }}
      >
        {label}
      </div>
      <div
        className="flex-1 rounded-full overflow-hidden"
        style={{ height: 10, background: 'rgba(0,0,0,0.4)', border: '1px solid var(--edge)' }}
      >
        <div
          style={{
            width: `${clampPct(pct)}%`,
            height: '100%',
            background: color,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
      <div
        className="text-xs font-mono-jet font-bold w-6 text-right"
        style={{ color }}
      >
        {value}
      </div>
    </div>
  )
}

function MetricCard({
  value,
  label,
  color,
}: {
  value: string
  label: string
  color?: string
}) {
  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-1"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      <div
        className="font-display text-xl leading-none"
        style={{ color: color ?? 'var(--foreground)' }}
      >
        {value}
      </div>
      <div className="text-[10px] leading-tight" style={{ color: 'var(--muted-ink)' }}>
        {label}
      </div>
    </div>
  )
}

function PlayerCard({
  pos,
  name,
  club,
  val,
}: {
  pos: string
  name: string
  club: string
  val: string
}) {
  const posColor =
    pos === 'GK'
      ? 'var(--gold)'
      : pos === 'DEF'
      ? 'var(--neon)'
      : pos === 'MED'
      ? 'var(--violet)'
      : 'var(--pitch-green)'
  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-1"
      style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
    >
      <div
        className="font-display text-sm w-fit px-2 rounded-md"
        style={{ color: 'var(--pitch-dark)', background: posColor }}
      >
        {pos}
      </div>
      <div className="text-sm font-bold leading-tight" style={{ color: 'var(--foreground)' }}>
        {name}
      </div>
      <div className="text-[11px] leading-tight" style={{ color: 'var(--muted-ink)' }}>
        {club}
      </div>
      <div className="font-mono-jet text-xs font-bold" style={{ color: 'var(--gold)' }}>
        {val}
      </div>
    </div>
  )
}

function EconRow({ k, v }: { k: string; v: string }) {
  return (
    <div
      className="flex items-center justify-between gap-3 py-1.5 border-b"
      style={{ borderColor: 'var(--edge)' }}
    >
      <span className="text-[11px]" style={{ color: 'var(--muted-ink)' }}>
        {k}
      </span>
      <span
        className="font-mono-jet text-[11px] font-semibold text-right"
        style={{ color: 'var(--foreground)' }}
      >
        {v}
      </span>
    </div>
  )
}

// ───────────────────────────────────────────────────────────
// Team profile (JSX conversion of buildTeamProfile)
// ───────────────────────────────────────────────────────────

function TeamProfile({
  team,
  canvasRef,
}: {
  team: TeamData
  canvasRef: RefObject<HTMLCanvasElement | null>
}) {
  const totalMatches = team.v + team.e + team.d
  return (
    <div className="animate-in fade-in-0 duration-500">
      {/* HEADER */}
      <div className={`rounded-2xl p-4 ${teamCardClass(team.fifa)}`}>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
          <div className="text-6xl md:text-7xl leading-none select-none">{team.flag}</div>
          <div className="flex-1 text-center md:text-left">
            <div
              className="font-display text-4xl md:text-5xl leading-none"
              style={{ color: 'var(--foreground)' }}
            >
              {team.name}
            </div>
            <div className="text-sm mt-1" style={{ color: 'var(--muted-ink)' }}>
              🧠 DT: {team.coach}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              <span
                className="px-2.5 py-1 rounded-md text-xs font-bold font-mono-jet"
                style={{
                  background: 'rgba(0,220,255,0.12)',
                  color: 'var(--neon)',
                  border: '1px solid rgba(0,220,255,0.3)',
                }}
              >
                {team.system}
              </span>
              <span
                className="px-2.5 py-1 rounded-md text-xs font-bold"
                style={{
                  background: 'rgba(245,200,66,0.12)',
                  color: 'var(--gold)',
                  border: '1px solid rgba(245,200,66,0.3)',
                }}
              >
                ⭐ {team.captain}
              </span>
            </div>
          </div>
          <div className="text-center min-w-[100px]">
            <div className="font-display text-5xl text-gold-metallic leading-none">
              {team.probCampeon}%
            </div>
            <div
              className="text-[10px] font-semibold uppercase mt-1"
              style={{ color: 'var(--muted-ink)' }}
            >
              Prob. Campeón
            </div>
            <div
              className="mt-1.5 rounded-full overflow-hidden mx-auto"
              style={{
                height: 6,
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--edge)',
              }}
            >
              <div
                style={{
                  width: `${clampPct(team.probCampeon * 4)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--gold), var(--gold-2))',
                  transition: 'width 0.6s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* STATS RÁPIDAS (10 cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-4">
        <StatCard value={`#${team.fifa}`} label="Ranking FIFA" color="var(--neon)" />
        <StatCard value={`${team.titulos} 🏆`} label="Títulos Mundiales" color="var(--gold)" />
        <StatCard
          value={`${team.mundiales}`}
          label="Participaciones"
          sub={`Mejor: ${team.mejor}`}
          color="var(--violet)"
        />
        <StatCard
          value={`${team.v}V ${team.e}E ${team.d}D`}
          label="Forma Reciente"
          color={winsColor(team.v)}
        />
        <StatCard
          value={team.valor}
          label="Valor del Plantel"
          sub={`Top: ${team.jugadorMasValioso}`}
          color="var(--gold)"
        />
        <StatCard value={`${team.edadProm}`} label="Edad Promedio" color="var(--neon)" />
        <StatCard
          value={`${team.golesAnotados}`}
          label="Goles Anotados/P"
          color="var(--pitch-green)"
        />
        <StatCard
          value={`${team.golesRecibidos}`}
          label="Goles Recibidos/P"
          color="var(--fire)"
        />
        <StatCard value={`${team.elo}`} label="Ranking ELO" color="var(--violet)" />
        <StatCard
          value={`${team.probClasif}%`}
          label="Prob. Clasificación"
          color="var(--neon)"
        />
      </div>

      {/* TACTICAL FIELD */}
      <SectionPanel title={`🗺️ Sistema Táctico — ${team.tactico.esquema}`}>
        <div className="max-w-[420px] mx-auto">
          <canvas
            ref={canvasRef}
            width={400}
            height={560}
            className="w-full block"
            style={{ borderRadius: 12 }}
            aria-label={`Formación ${team.tactico.esquema} de ${team.name}`}
          />
        </div>
      </SectionPanel>

      {/* KEY PLAYERS */}
      <SectionPanel title="⚽ Jugadores Clave">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {team.jugadores.map((j, i) => (
            <PlayerCard
              key={`${j.name}-${i}`}
              pos={j.pos}
              name={j.name}
              club={j.club}
              val={j.val}
            />
          ))}
        </div>
      </SectionPanel>

      {/* ADVANCED STATS */}
      <SectionPanel title="📊 Estadísticas Avanzadas">
        <ProbRow
          label="Clasif. fase grupos"
          pct={team.probClasif}
          gradient="linear-gradient(90deg, var(--pitch-green), #00b86c)"
          display={`${team.probClasif}%`}
        />
        <ProbRow
          label="Ganar el Mundial"
          pct={team.probCampeon * 4}
          gradient="linear-gradient(90deg, var(--gold), var(--gold-2))"
          display={`${team.probCampeon}%`}
        />
        <ProbRow
          label="Goles por partido"
          pct={(team.golesAnotados / 3) * 100}
          gradient="linear-gradient(90deg, var(--neon), var(--violet))"
          display={`${team.golesAnotados}`}
        />
        <ProbRow
          label="Defensa (goles rec.)"
          pct={(team.golesRecibidos / 2.5) * 100}
          gradient="linear-gradient(90deg, var(--fire), #ff8fa0)"
          display={`${team.golesRecibidos}`}
        />

        {/* Mini V/E/D chart */}
        <div className="mt-4">
          <div
            className="text-[11px] font-bold uppercase mb-2 tracking-wide"
            style={{ color: 'var(--muted-ink)' }}
          >
            Forma Reciente ({totalMatches} partidos)
          </div>
          <ChartRow
            label="Victorias"
            pct={(team.v / totalMatches) * 100}
            color="var(--pitch-green)"
            value={team.v}
          />
          <ChartRow
            label="Empates"
            pct={(team.e / totalMatches) * 100}
            color="var(--neon)"
            value={team.e}
          />
          <ChartRow
            label="Derrotas"
            pct={(team.d / totalMatches) * 100}
            color="var(--fire)"
            value={team.d}
          />
        </div>
      </SectionPanel>

      {/* ECON INFO */}
      <SectionPanel title="🏦 Información Económica">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <div>
            <EconRow k="Población" v={team.econ.poblacion} />
            <EconRow k="PIB" v={team.econ.pib} />
            <EconRow k="PIB per cápita" v={team.econ.pibPerCapita} />
            <EconRow k="Reservas internacionales" v={team.econ.reservas} />
            <EconRow k="Inflación" v={team.econ.inflacion} />
          </div>
          <div>
            <EconRow k="Deuda/PIB" v={team.econ.deudaPib} />
            <EconRow k="Tipo de cambio" v={team.econ.tipoCambio} />
            <EconRow k="Riesgo País" v={team.econ.riesgoPais} />
            <EconRow k="Exportación principal" v={team.econ.exportPrinc} />
            <EconRow k="Importación principal" v={team.econ.importPrinc} />
          </div>
        </div>
      </SectionPanel>

      {/* METRICS */}
      <SectionPanel title="💡 Métricas Especiales para Economistas">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          <MetricCard
            value={team.metricas.pibXjugador}
            label="PIB por jugador convocado"
          />
          <MetricCard
            value={team.metricas.pibXgol}
            label="PIB por gol histórico en Mundiales"
          />
          <MetricCard
            value={team.metricas.valorPlantelPib}
            label="Valor del plantel como % del PIB"
          />
          <MetricCard
            value={team.metricas.reservasXjugador}
            label="Reservas internacionales por jugador"
          />
          <MetricCard
            value={`#${team.metricas.rankEco}`}
            label="Ranking económico mundial"
            color="var(--gold)"
          />
          <MetricCard
            value={`#${team.metricas.rankFifa}`}
            label="Ranking FIFA"
            color="var(--neon)"
          />
          <MetricCard
            value={`${team.metricas.diffRank > 0 ? '+' : ''}${team.metricas.diffRank}`}
            label="Diferencia Ranking FIFA − Económico"
            color={diffRankColor(team.metricas.diffRank)}
          />
        </div>
      </SectionPanel>

      {/* CURIOSITIES */}
      <SectionPanel title="🌟 Curiosidades">
        <ul className="space-y-1.5 list-disc list-inside marker:text-[var(--gold)]">
          {team.curiosidades.map((c, i) => (
            <li
              key={i}
              className="text-sm leading-relaxed"
              style={{ color: 'var(--foreground)' }}
            >
              {c}
            </li>
          ))}
        </ul>
      </SectionPanel>
    </div>
  )
}

// ───────────────────────────────────────────────────────────
// Comparador (JSX conversion of updateComparador)
// ───────────────────────────────────────────────────────────

type CmpRow = {
  label: string
  v1: string | number
  v2: string | number
  /** null = no comparison (e.g. string values); true = lower wins; false = higher wins */
  lowerBetter: boolean | null
  suffix?: string
}

function CmpCell({
  value,
  suffix,
  isWinner,
}: {
  value: string | number
  suffix?: string
  isWinner: boolean
}) {
  return (
    <td
      className="text-center py-2 px-3 font-mono-jet text-sm align-middle"
      style={{
        color: isWinner ? 'var(--pitch-green)' : 'var(--foreground)',
        background: isWinner ? 'rgba(0,255,157,0.10)' : 'transparent',
        fontWeight: isWinner ? 700 : 400,
      }}
    >
      {value}
      {suffix ?? ''}
    </td>
  )
}

function Comparador({ t1, t2 }: { t1: TeamData | null; t2: TeamData | null }) {
  if (!t1 || !t2) {
    return (
      <div className="text-xs mt-3" style={{ color: 'var(--muted-ink)' }}>
        Selecciona dos equipos para comparar.
      </div>
    )
  }

  const rows: CmpRow[] = [
    { label: 'Ranking FIFA', v1: t1.fifa, v2: t2.fifa, lowerBetter: true },
    { label: 'ELO Rating', v1: t1.elo, v2: t2.elo, lowerBetter: false },
    { label: 'Títulos Mundiales', v1: t1.titulos, v2: t2.titulos, lowerBetter: false },
    { label: 'Participaciones', v1: t1.mundiales, v2: t2.mundiales, lowerBetter: false },
    {
      label: 'Prob. Campeón',
      v1: t1.probCampeon,
      v2: t2.probCampeon,
      lowerBetter: false,
      suffix: '%',
    },
    {
      label: 'Prob. Clasificación',
      v1: t1.probClasif,
      v2: t2.probClasif,
      lowerBetter: false,
      suffix: '%',
    },
    { label: 'Valor del Plantel', v1: t1.valor, v2: t2.valor, lowerBetter: null },
    { label: 'PIB', v1: t1.econ.pib, v2: t2.econ.pib, lowerBetter: null },
    {
      label: 'PIB per cápita',
      v1: t1.econ.pibPerCapita,
      v2: t2.econ.pibPerCapita,
      lowerBetter: null,
    },
    { label: 'Población', v1: t1.econ.poblacion, v2: t2.econ.poblacion, lowerBetter: null },
    {
      label: 'Reservas Internacionales',
      v1: t1.econ.reservas,
      v2: t2.econ.reservas,
      lowerBetter: null,
    },
    {
      label: 'Goles Anotados/P',
      v1: t1.golesAnotados,
      v2: t2.golesAnotados,
      lowerBetter: false,
    },
    {
      label: 'Goles Recibidos/P',
      v1: t1.golesRecibidos,
      v2: t2.golesRecibidos,
      lowerBetter: true,
    },
    { label: 'Edad Promedio', v1: t1.edadProm, v2: t2.edadProm, lowerBetter: true },
  ]

  return (
    <div className="mt-3 overflow-x-auto scroll-slim">
      <table className="w-full text-sm" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--edge)' }}>
            <th
              className="text-left py-2 px-3 text-xs font-bold uppercase tracking-wide"
              style={{ color: 'var(--muted-ink)' }}
            >
              Indicador
            </th>
            <th
              className="text-center py-2 px-3 text-base font-display"
              style={{ color: 'var(--gold)', letterSpacing: '0.04em' }}
            >
              {t1.flag} {t1.name}
            </th>
            <th
              className="text-center py-2 px-3 text-base font-display"
              style={{ color: 'var(--neon)', letterSpacing: '0.04em' }}
            >
              {t2.flag} {t2.name}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            let w1 = false
            let w2 = false
            if (
              r.lowerBetter !== null &&
              typeof r.v1 === 'number' &&
              typeof r.v2 === 'number'
            ) {
              if (r.lowerBetter) {
                if (r.v1 < r.v2) w1 = true
                else if (r.v2 < r.v1) w2 = true
              } else {
                if (r.v1 > r.v2) w1 = true
                else if (r.v2 > r.v1) w2 = true
              }
            }
            return (
              <tr key={i} style={{ borderBottom: '1px solid var(--edge)' }}>
                <td
                  className="text-left py-2 px-3 text-xs"
                  style={{ color: 'var(--muted-ink)' }}
                >
                  {r.label}
                </td>
                <CmpCell value={r.v1} suffix={r.suffix} isWinner={w1} />
                <CmpCell value={r.v2} suffix={r.suffix} isWinner={w2} />
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="text-[10px] mt-2" style={{ color: 'var(--pitch-green)' }}>
        ✅ Verde = mejor valor en esa categoría
      </div>
    </div>
  )
}

// ───────────────────────────────────────────────────────────
// Main exported component
// ───────────────────────────────────────────────────────────

export function EquiposSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTeamId, setActiveTeamId] = useState<string | null>(null)
  const [cmpTeam1Id, setCmpTeam1Id] = useState<string>('')
  const [cmpTeam2Id, setCmpTeam2Id] = useState<string>('')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const activeTeam = activeTeamId
    ? (TEAMS_DATA.find((t) => t.id === activeTeamId) ?? null)
    : null

  const filteredTeams = TEAMS_DATA.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Redraw the tactical field whenever the active team changes.
  useEffect(() => {
    if (activeTeam && canvasRef.current) {
      drawField(canvasRef.current, activeTeam)
    }
  }, [activeTeam])

  const cmpTeam1 = cmpTeam1Id
    ? (TEAMS_DATA.find((t) => t.id === cmpTeam1Id) ?? null)
    : null
  const cmpTeam2 = cmpTeam2Id
    ? (TEAMS_DATA.find((t) => t.id === cmpTeam2Id) ?? null)
    : null

  // Sentinel value used to keep the "—" empty option available inside the
  // shadcn Select (which forbids empty-string values).
  const NONE = '__none__'

  return (
    <div style={{ paddingTop: 4 }}>
      {/* HERO */}
      <div
        className="rounded-2xl p-6 pitch-lines text-center"
        style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
      >
        <div
          className="font-display text-3xl md:text-5xl"
          style={{ color: 'var(--gold)', letterSpacing: '0.05em' }}
        >
          📈 Centro de Inteligencia Mundialista
        </div>
        <div className="text-sm mt-2" style={{ color: 'var(--muted-ink)' }}>
          Datos futbolísticos · Económicos · Tácticos · Comparador
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex flex-wrap items-center gap-2 my-3">
        <Input
          type="text"
          placeholder="🔍 Buscar equipo..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[160px]"
          aria-label="Buscar equipo"
        />
      </div>

      {/* FLAG GRID */}
      <div
        className="grid gap-2 max-h-72 overflow-y-auto scroll-slim pr-1"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))' }}
      >
        {filteredTeams.length === 0 ? (
          <div
            className="text-sm py-6 col-span-full text-center"
            style={{ color: 'var(--muted-ink)' }}
          >
            Ningún equipo coincide con tu búsqueda.
          </div>
        ) : (
          filteredTeams.map((t) => {
            const isActive = t.id === activeTeamId
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTeamId(t.id)}
                className="flex flex-col items-center gap-1 p-2 rounded-xl transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  background: isActive ? 'rgba(0,220,255,0.10)' : 'var(--card-panel)',
                  border: isActive ? '1px solid var(--neon)' : '1px solid var(--edge)',
                  boxShadow: isActive ? '0 0 12px rgba(0,220,255,0.35)' : 'none',
                  cursor: 'pointer',
                }}
                aria-pressed={isActive}
                aria-label={`Ver perfil de ${t.name}`}
              >
                <span className="text-3xl leading-none select-none">{t.flag}</span>
                <span
                  className="text-[11px] font-semibold text-center leading-tight"
                  style={{ color: 'var(--foreground)' }}
                >
                  {t.name}
                </span>
              </button>
            )
          })
        )}
      </div>

      {/* PROFILE */}
      {activeTeam ? (
        <TeamProfile key={activeTeam.id} team={activeTeam} canvasRef={canvasRef} />
      ) : (
        <div
          className="rounded-2xl p-6 mt-4 text-center"
          style={{ background: 'var(--card-panel)', border: '1px solid var(--edge)' }}
        >
          <div className="text-sm" style={{ color: 'var(--muted-ink)' }}>
            Selecciona una bandera para ver el perfil completo del equipo.
          </div>
        </div>
      )}

      {/* COMPARADOR */}
      <SectionPanel title="⚖️ Comparador de Equipos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            value={cmpTeam1Id || NONE}
            onValueChange={(v) => setCmpTeam1Id(v === NONE ? '' : v)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="— Equipo 1 —" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>— Equipo 1 —</SelectItem>
              {TEAMS_DATA.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.flag} {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={cmpTeam2Id || NONE}
            onValueChange={(v) => setCmpTeam2Id(v === NONE ? '' : v)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="— Equipo 2 —" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE}>— Equipo 2 —</SelectItem>
              {TEAMS_DATA.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.flag} {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Comparador t1={cmpTeam1} t2={cmpTeam2} />
      </SectionPanel>
    </div>
  )
}
