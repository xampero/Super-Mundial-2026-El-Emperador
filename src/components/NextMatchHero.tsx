'use client';

// NextMatchHero — FIFA/FC "kick-off screen" style banner shown at the top of
// the Partidos tab. Finds the next upcoming match the current user hasn't
// predicted yet (or just the next upcoming match if all are predicted), and
// shows a live countdown plus the two teams with their flags.

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/hooks/useGame';
import { GM, EROUNDS } from '@/data/tournament';
import { parseMatchDate } from '@/lib/dates';
import type { MatchData } from '@/lib/types';

type FlatMatch = {
  id: string;
  date: string;
  t1: string;
  t2: string;
  data: MatchData;
};

/**
 * Parse a match date string ("11 Jun" / "19 Jul · MetLife NJ") into a Date
 * fixed at 18:00 local time on that day. Returns null if unparseable.
 * parseMatchDate gives us noon; we move it to the 18:00 kick-off slot.
 */
function matchKickoff(raw: string): Date | null {
  const d = parseMatchDate(raw);
  if (!d) return null;
  d.setHours(18, 0, 0, 0);
  return d;
}

/**
 * Split a team string like "🇲🇽 México" or "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra" into a
 * leading flag emoji + the rest as the team name. Handles regional-indicator
 * pairs and tag-sequence flags (England/Scotland) by walking code points
 * until the first letter, digit, or whitespace.
 */
function splitFlag(s: string): { flag: string; name: string } {
  const trimmed = (s || '').trim();
  if (!trimmed) return { flag: '🏳️', name: 'Por definir' };
  const chars = Array.from(trimmed);
  let i = 0;
  while (i < chars.length && !/[\p{L}\p{N}\s]/u.test(chars[i])) i++;
  const flag = chars.slice(0, i).join('').trim();
  const name = chars.slice(i).join('').trim() || trimmed;
  return { flag: flag || '🏳️', name };
}

// Matches are considered "live" (and shown as EN JUEGO) for up to 3 hours
// after kick-off, giving the admin a window to load the result before the
// banner rolls forward to the next match.
const LIVE_WINDOW_MS = 3 * 60 * 60 * 1000;

export function NextMatchHero() {
  const S = useGame((s) => s.S);
  const PREDS = useGame((s) => s.PREDS);
  const myName = useGame((s) => s.myName);

  // `now` ticks every second. We start at null and only set it on the client
  // so the server-rendered HTML matches the first client render (avoids a
  // hydration mismatch from the wall-clock difference). The first update is
  // deferred via setTimeout so we don't call setState synchronously in the
  // effect body (which the react-hooks/set-state-in-effect rule forbids).
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  // Build the full match list (group + elimination) merging the static
  // schedule with whatever live data Firebase has given us so far.
  const matches = useMemo<FlatMatch[]>(() => {
    const out: FlatMatch[] = [];
    Object.keys(GM).forEach((g) => {
      GM[g].forEach((m, i) => {
        const id = `g_${g}_${i}`;
        const fallback: MatchData = { t1: m[1], t2: m[2], date: m[0], g1: '', g2: '' };
        const data: MatchData = S.gM[id] || fallback;
        out.push({
          id,
          date: data.date || m[0],
          t1: data.t1 || m[1],
          t2: data.t2 || m[2],
          data,
        });
      });
    });
    EROUNDS.forEach((r) => {
      for (let i = 0; i < r.count; i++) {
        const id = `e_${r.id}_${i}`;
        const fallback: MatchData = {
          t1: 'Por definir',
          t2: 'Por definir',
          date: r.dates,
          g1: '',
          g2: '',
          round: r.id,
        };
        const data: MatchData = S.eM[id] || fallback;
        out.push({
          id,
          date: data.date || r.dates,
          t1: data.t1,
          t2: data.t2,
          data,
        });
      }
    });
    return out;
  }, [S.gM, S.eM]);

  // ── SSR-safe loading state (now is null on the very first render) ──
  if (now === null) {
    return (
      <div
        className="relative w-full rounded-2xl overflow-hidden mb-4"
        style={{
          minHeight: 132,
          background: 'linear-gradient(120deg, #06090f 0%, #0a1322 55%, #06090f 100%)',
          border: '1px solid var(--edge)',
          boxShadow: '0 6px 28px rgba(0,0,0,.5)',
        }}
      >
        <div className="absolute inset-0 pitch-lines opacity-70 pointer-events-none" />
        <div className="relative flex items-center justify-center px-6 py-7" style={{ minHeight: 132 }}>
          <span
            className="font-display text-xs sm:text-sm tracking-[0.35em] uppercase animate-pulse"
            style={{ color: 'var(--muted-ink)' }}
          >
            Cargando próximo partido…
          </span>
        </div>
      </div>
    );
  }

  const nowMs = now.getTime();

  // Pick the next match: first upcoming match the user hasn't predicted,
  // falling back to the first upcoming match if all are predicted. Skip
  // "Por definir" eliminations and anything more than 3h past kick-off.
  const upcoming = matches
    .map((m) => ({ m, ko: matchKickoff(m.date) }))
    .filter((x): x is { m: FlatMatch; ko: Date } => x.ko !== null)
    .filter((x) => {
      if (x.ko.getTime() + LIVE_WINDOW_MS < nowMs) return false;
      if (x.m.t1 === 'Por definir' || x.m.t2 === 'Por definir') return false;
      return true;
    })
    .sort((a, b) => a.ko.getTime() - b.ko.getTime());

  const me = myName || '';
  const myPreds = PREDS[me] || {};
  const unpredicated = upcoming.find((x) => !myPreds[x.m.id]);
  const next: FlatMatch | null = unpredicated ? unpredicated.m : upcoming[0]?.m || null;

  // ── No upcoming matches → finished / pending state ──
  if (!next) {
    // Distinguish "tournament truly over" from "elimination bracket not yet
    // loaded" (early in the knockout phase, when group stage is done but
    // the admin hasn't filled in the R32 matchups yet).
    const hasUpcomingUndefined = matches.some((m) => {
      const ko = matchKickoff(m.date);
      if (!ko || ko.getTime() + LIVE_WINDOW_MS < nowMs) return false;
      return m.t1 === 'Por definir' || m.t2 === 'Por definir';
    });

    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full rounded-2xl overflow-hidden mb-4"
        style={{
          minHeight: 132,
          background: hasUpcomingUndefined
            ? 'linear-gradient(135deg, rgba(0,220,255,.12) 0%, rgba(10,18,35,.96) 60%)'
            : 'linear-gradient(135deg, rgba(245,200,66,.16) 0%, rgba(10,18,35,.96) 60%)',
          border: hasUpcomingUndefined
            ? '1px solid rgba(0,220,255,.32)'
            : '1px solid rgba(245,200,66,.32)',
          boxShadow: '0 6px 28px rgba(0,0,0,.5)',
        }}
      >
        <div className="absolute inset-0 pitch-lines opacity-60 pointer-events-none" />
        <div
          className="relative flex flex-col items-center justify-center text-center px-6 py-7"
          style={{ minHeight: 132 }}
        >
          <div className="font-display text-3xl sm:text-4xl text-gold-metallic tracking-[0.18em]">
            {hasUpcomingUndefined ? '⏳ PRÓXIMO PARTIDO POR DEFINIR' : '🏆 TORNEO FINALIZADO'}
          </div>
          <div className="text-xs sm:text-sm mt-1.5" style={{ color: 'var(--muted-ink)' }}>
            {hasUpcomingUndefined
              ? 'Las llaves eliminatorias aún no fueron cargadas. Volvé en breve.'
              : 'Super Mundial 2026 — El Emperador. ¡Gracias por jugar!'}
          </div>
        </div>
        <div
          className="absolute left-0 right-0 bottom-0 h-[3px]"
          style={{
            background: hasUpcomingUndefined
              ? 'linear-gradient(90deg, var(--neon), var(--violet))'
              : 'linear-gradient(90deg, var(--gold), var(--neon), var(--violet))',
          }}
        />
      </motion.div>
    );
  }

  const ko = matchKickoff(next.date) as Date;
  const ms = ko.getTime() - nowMs;
  const live = ms <= 0;

  let days = 0;
  let hours = 0;
  let mins = 0;
  let secs = 0;
  if (ms > 0) {
    days = Math.floor(ms / 86_400_000);
    hours = Math.floor((ms % 86_400_000) / 3_600_000);
    mins = Math.floor((ms % 3_600_000) / 60_000);
    secs = Math.floor((ms % 60_000) / 1000);
  }

  const sameDay =
    !live &&
    ko.getFullYear() === now.getFullYear() &&
    ko.getMonth() === now.getMonth() &&
    ko.getDate() === now.getDate();

  const hh = String(ko.getHours()).padStart(2, '0');
  const mm = String(ko.getMinutes()).padStart(2, '0');

  const a = splitFlag(next.t1);
  const b = splitFlag(next.t2);
  const alreadyPredicted = !!myPreds[next.id];

  const dateLabel = ko.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full rounded-2xl overflow-hidden mb-4"
      style={{
        minHeight: 132,
        background: 'linear-gradient(120deg, #06090f 0%, #0a1322 55%, #06090f 100%)',
        border: '1px solid var(--edge)',
        boxShadow: '0 6px 28px rgba(0,0,0,.5)',
      }}
    >
      {/* Pitch lines overlay */}
      <div className="absolute inset-0 pitch-lines opacity-70 pointer-events-none" />

      {/* Glow accents */}
      <div
        className="absolute -top-12 -left-10 w-44 h-44 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(0,220,255,.12)' }}
      />
      <div
        className="absolute -bottom-12 right-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(124,92,255,.14)' }}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4">
        {/* Left: label + teams */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="font-display text-xs sm:text-sm tracking-[0.35em] uppercase"
              style={{ color: 'var(--neon)' }}
            >
              Próximo Partido
            </span>
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider"
              style={
                alreadyPredicted
                  ? {
                      background: 'rgba(0,255,157,.15)',
                      color: 'var(--pitch-green)',
                      border: '1px solid rgba(0,255,157,.35)',
                    }
                  : {
                      background: 'rgba(255,79,106,.15)',
                      color: 'var(--fire)',
                      border: '1px solid rgba(255,79,106,.35)',
                    }
              }
            >
              {alreadyPredicted ? '✓ Predicho' : 'Sin predecir'}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Team 1 */}
            <div className="flex flex-col items-center min-w-0 flex-1">
              <span className="text-4xl sm:text-5xl leading-none" aria-hidden>
                {a.flag}
              </span>
              <span className="font-display text-sm sm:text-base text-white tracking-wide mt-1 truncate max-w-full">
                {a.name}
              </span>
            </div>

            {/* VS */}
            <motion.div
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="font-display text-2xl sm:text-3xl text-neon-metallic px-1"
              style={{ textShadow: '0 0 12px rgba(0,220,255,.6)' }}
            >
              VS
            </motion.div>

            {/* Team 2 */}
            <div className="flex flex-col items-center min-w-0 flex-1">
              <span className="text-4xl sm:text-5xl leading-none" aria-hidden>
                {b.flag}
              </span>
              <span className="font-display text-sm sm:text-base text-white tracking-wide mt-1 truncate max-w-full">
                {b.name}
              </span>
            </div>
          </div>
        </div>

        {/* Right: countdown */}
        <motion.div
          animate={{ opacity: [0.94, 1, 0.94] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="sm:w-[320px] sm:flex-shrink-0 rounded-xl px-4 py-3"
          style={{
            background: 'rgba(0,0,0,.38)',
            border: '1px solid var(--edge)',
          }}
        >
          {live ? (
            <div className="flex items-center justify-center gap-2.5 py-1">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full pulse-dot"
                style={{ background: 'var(--pitch-green)', boxShadow: '0 0 10px var(--pitch-green)' }}
              />
              <span className="font-display text-3xl sm:text-4xl text-gold-metallic tracking-widest">
                EN JUEGO
              </span>
            </div>
          ) : sameDay ? (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-0.5">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full pulse-dot"
                  style={{ background: 'var(--pitch-green)', boxShadow: '0 0 10px var(--pitch-green)' }}
                />
                <span
                  className="font-display text-base sm:text-lg tracking-[0.35em] uppercase"
                  style={{ color: 'var(--pitch-green)' }}
                >
                  Hoy
                </span>
              </div>
              <div className="font-display text-4xl sm:text-5xl text-gold-metallic tracking-wider">
                {hh}:{mm}
              </div>
              <div
                className="text-[10px] uppercase tracking-widest mt-0.5"
                style={{ color: 'var(--muted-ink)' }}
              >
                Kick-off · hora local
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span
                  className="inline-block w-2 h-2 rounded-full pulse-dot"
                  style={{ background: 'var(--neon)', boxShadow: '0 0 8px var(--neon)' }}
                />
                <span
                  className="font-display text-[11px] sm:text-xs tracking-[0.35em] uppercase"
                  style={{ color: 'var(--muted-ink)' }}
                >
                  Kick-off en
                </span>
              </div>
              <div className="flex items-end justify-center gap-2 sm:gap-3">
                <CountUnit value={days} suffix="d" />
                <CountUnit value={hours} suffix="h" />
                <CountUnit value={mins} suffix="m" />
              </div>
              <div
                className="text-center text-[10px] uppercase tracking-widest mt-1"
                style={{ color: 'var(--muted-ink)' }}
              >
                +{secs}s · {dateLabel} · {hh}:{mm}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom accent bar */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[3px]"
        style={{ background: 'linear-gradient(90deg, var(--neon) 0%, var(--violet) 100%)' }}
      />
    </motion.div>
  );
}

function CountUnit({ value, suffix }: { value: number; suffix: string }) {
  const pad = value < 10 ? `0${value}` : `${value}`;
  return (
    <div className="flex items-end">
      <span className="font-display text-4xl sm:text-5xl text-gold-metallic leading-none tracking-wider">
        {pad}
      </span>
      <span
        className="font-display text-xl sm:text-2xl text-gold-metallic leading-none ml-0.5"
        style={{ opacity: 0.65 }}
      >
        {suffix}
      </span>
    </div>
  );
}
