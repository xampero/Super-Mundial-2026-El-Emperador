# Task r2-2 — NextMatchHero

**File**: `/home/z/my-project/src/components/NextMatchHero.tsx`
**Status**: complete · lint PASS · tsc PASS (no errors in this file)

## What it does
A FIFA/FC kick-off-screen-style banner for the top of the Partidos tab. Finds the next upcoming match (group or elimination) that the current user hasn't predicted yet — or, if all upcoming are predicted, the first upcoming match — and shows a live countdown + the two teams with their flags.

## Key implementation notes (for downstream agents)
- **No props.** Pulls everything from `useGame`: `S` (GameState with `gM`/`eM`), `PREDS`, `myName`.
- **`matchKickoff(raw)`** wraps `parseMatchDate` (from `@/lib/dates`) and forces 18:00 via `setHours(18,0,0,0)`. Returns `Date | null`.
- **`splitFlag(s)`** walks code points via `Array.from` to handle regional-indicator pairs (🇲🇽) AND tag-sequence flags (🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra, 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Escocia). Uses `\p{L}\p{N}\s` Unicode property escapes.
- **SSR safety**: `now` is `useState<Date | null>(null)`. First tick is deferred via `setTimeout(tick, 0)` to avoid `react-hooks/set-state-in-effect`. Loading skeleton renders while `now === null` so server HTML matches first client render.
- **Match selection**: filter to parseable-kickoff, skip 'Por definir', skip anything >3h past kick-off (LIVE_WINDOW_MS grace window so 'EN JUEGO' stays visible until admin loads result). Sort by kick-off. Prefer first unpredicated; fallback to first upcoming.
- **States**: live (ms≤0) → "EN JUEGO" gold + green pulse-dot · sameDay → "HOY · HH:MM" green pulse · else → "Xd Yh Zm" gold-metallic with "+Xs · date · HH:MM" subtitle.
- **No-match state**: distinguishes "tournament over" (no upcoming at all) → "🏆 TORNEO FINALIZADO" gold border, from "bracket pending" (upcoming but all 'Por definir') → "⏳ PRÓXIMO PARTIDO POR DEFINIR" neon border.
- **Animations**: outer `motion.div` entrance fade+slide-up (0.5s ease-out); inner countdown panel infinite opacity pulse [0.94,1,0.94]; "VS" infinite opacity pulse [0.55,1,0.55].
- **Responsive**: `flex-col sm:flex-row` — on mobile teams stack on top, countdown below.
- **Visual**: dark gradient base, `.pitch-lines` overlay at 70%, neon + violet glow blurs in corners, neon→violet 3px bottom accent bar. Uses CSS vars (`--neon`, `--violet`, `--pitch-green`, `--fire`, `--gold`, `--muted-ink`, `--edge`) and FUT classes (`.font-display`, `.text-gold-metallic`, `.text-neon-metallic`, `.pulse-dot`, `.pitch-lines`).

## To wire it in
Drop `<NextMatchHero />` at the top of `GruposSection`'s return (above the view switcher). It renders `mb-4` so spacing is built in.

## Verification
- `bun run lint` → 0 errors, 0 warnings
- `bunx tsc --noEmit | grep NextMatchHero` → no output (no errors)
