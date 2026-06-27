'use client';

import { useGame } from '@/hooks/useGame';

/**
 * Renders a brief "⚽ GOAL!" pop in the center of the screen whenever
 * `goalPopKey` changes (fires on every prediction/result save).
 *
 * Implementation note: we use `goalPopKey` as a React `key` so the element
 * remounts on each goal, restarting the CSS animation. The animation itself
 * fades the element to opacity:0 after 1.8s — no state needed, which avoids
 * the "setState in effect" lint rule.
 */
export function GoalPop() {
  const key = useGame((s) => s.goalPopKey);
  if (key === 0) return null;
  // The element stays mounted (invisible) after the animation ends,
  // but it's pointer-events:none and tiny, so it's harmless.
  return <div key={key} className="goal-pop">⚽</div>;
}
