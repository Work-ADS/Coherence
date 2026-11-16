import { prefersReducedMotion } from '../motion-v2';

/**
 * stepperAdvance — the motion when a step advances (DS `stepperAdvance`, Afi / LK stepper),
 * on the markup of `afi-stepper`:
 *  - the connector after a newly reached step FILLS (`--motion-duration-move`, 60 ms after
 *    the previous one plus 140 ms per step);
 *  - the number of the step that was current blurs into its check on the spring and the
 *    marker recolours (`--mo-dur-out`);
 *  - the new current marker blurs into its selected state with a glow ring
 *    (`--mo-dur-in-out` on `--mo-ease-out`).
 * Web Animations on the live styles, so skins recolour it. `prev` / `now` are 1-based.
 * Reduced motion: nothing.
 */
const PREFIX = 'afi-stepper';
const STAGGER_MS = 140;
const FILL_LEAD_MS = 60;
const CHECK_LEAD_MS = 60;
const CURRENT_LEAD_MS = 380;

function tok(name: string, fallback: string): string {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  } catch {
    return fallback;
  }
}

function tokMs(name: string, fallback: string): number {
  const v = tok(name, fallback);
  return v.endsWith('ms') ? parseFloat(v) : v.endsWith('s') ? parseFloat(v) * 1000 : parseFloat(v) || parseFloat(fallback);
}

function tokPx(name: string, fallback: string): number {
  return parseFloat(tok(name, fallback)) || parseFloat(fallback);
}

type Look = { backgroundColor: string; color: string; borderColor: string };

function look(badge: HTMLElement): Look {
  const c = getComputedStyle(badge);
  return { backgroundColor: c.backgroundColor, color: c.color, borderColor: c.borderTopColor };
}

/** The marker's look in another state, read by swapping the item's state class for a moment. */
function lookAs(item: HTMLElement, badge: HTMLElement, state: 'done' | 'current' | 'todo'): Look {
  const keep = item.className;
  item.className = `${PREFIX}__item ${PREFIX}__item--${state}`;
  const l = look(badge);
  item.className = keep;
  return l;
}

export function stepperAdvance(root: HTMLElement | null | undefined, prev: number | null | undefined, now: number | null | undefined): void {
  if (!root || prefersReducedMotion() || prev == null || now == null || !(now > prev)) return;
  const items = Array.from(root.querySelectorAll<HTMLElement>(`.${PREFIX}__item`));
  if (!items.length || !items[0]!.animate) return;

  const spring = tok('--mo-ease-out-spring', 'cubic-bezier(.34,1.35,.5,1)');
  const out = tok('--mo-ease-out', 'cubic-bezier(.16,1,.3,1)');
  const vertical = root.classList.contains(`${PREFIX}--vertical`);
  const base = Math.max(prev, 1);
  const durOut = tokMs('--mo-dur-out', '400ms');
  const durSpring = tokMs('--mo-dur-out-spring', '1000ms');
  const durInOut = tokMs('--mo-dur-in-out', '800ms');
  const durMove = tokMs('--motion-duration-move', '800ms');
  const moveEase = tok('--motion-easing-move', out);
  const glow = tokPx('--dimension-1-5', '6px') + tokPx('--dimension-0-25', '1px');

  items.forEach((item, i) => {
    const n = i + 1;
    const badge = item.querySelector<HTMLElement>(`.${PREFIX}__badge`);
    if (!badge) return;
    const off = Math.max(0, n - base - 1) * STAGGER_MS;

    // 1. The connector that leads into step n fills.
    const connector = item.previousElementSibling as HTMLElement | null;
    if (n > base && n <= now && n > 1 && connector?.classList.contains(`${PREFIX}__connector`)) {
      fillConnector(connector, vertical, off + FILL_LEAD_MS, durMove, moveEase);
    }

    // 2. The step that was current becomes done: number -> check.
    if (prev >= 1 && n >= prev && n < now) {
      const to = look(badge);
      const from = lookAs(item, badge, 'current');
      badge.animate([from, to], { duration: durOut, easing: out, delay: off });
      numberToCheck(badge, n, off, spring, out, durOut, durSpring);
    }

    // 3. The new current step: blur in with a glow ring.
    if (n === now) {
      const to = look(badge);
      const from = lookAs(item, badge, 'todo');
      const delay = off + CURRENT_LEAD_MS;
      badge.animate(
        [
          { ...from, filter: `blur(${tokPx('--motion-reveal-blur-light', '4px') - 1}px)` },
          { ...to, filter: 'blur(0px)' },
        ],
        { duration: durInOut, easing: out, delay, fill: 'backwards' },
      );
      badge.animate(
        [
          { boxShadow: `0 0 0 0 color-mix(in srgb, ${to.borderColor} 45%, transparent)` },
          { boxShadow: `0 0 0 ${glow}px color-mix(in srgb, ${to.borderColor} 0%, transparent)` },
        ],
        { duration: durInOut, easing: out, delay },
      );
    }
  });
}

function fillConnector(connector: HTMLElement, vertical: boolean, delay: number, duration: number, easing: string): void {
  const fill = getComputedStyle(connector).backgroundColor;
  const keep = connector.className;
  connector.className = keep.replace(`${PREFIX}__connector--filled`, `${PREFIX}__connector--muted`);
  const baseColor = getComputedStyle(connector).backgroundColor;
  connector.className = keep;
  const origin = vertical ? 'center top' : 'left center';
  connector.style.background = `linear-gradient(${fill}, ${fill}) ${origin} / ${vertical ? '100% 0%' : '0% 100%'} no-repeat, linear-gradient(${baseColor}, ${baseColor})`;
  const a = connector.animate(
    [
      { backgroundSize: `${vertical ? '100% 0%' : '0% 100%'}, 100% 100%` },
      { backgroundSize: '100% 100%, 100% 100%' },
    ],
    { duration, easing, delay, fill: 'both' },
  );
  const clear = () => {
    connector.style.removeProperty('background');
    a.cancel();
  };
  a.onfinish = clear;
  a.oncancel = () => connector.style.removeProperty('background');
}

function numberToCheck(badge: HTMLElement, n: number, delay: number, spring: string, out: string, durOut: number, durSpring: number): void {
  const check = badge.querySelector<SVGElement>(`.${PREFIX}__check`);
  const ghost = document.createElement('span');
  ghost.textContent = String(n);
  ghost.setAttribute('aria-hidden', 'true');
  ghost.className = `${PREFIX}__number`;
  ghost.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;pointer-events:none';
  const hadPosition = getComputedStyle(badge).position !== 'static';
  if (!hadPosition) badge.style.position = 'relative';
  badge.appendChild(ghost);
  const blur = tokPx('--motion-reveal-blur-light', '4px');
  const gone = ghost.animate(
    [
      { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' },
      { opacity: 0, filter: `blur(${blur}px)`, transform: 'scale(.6)' },
    ],
    { duration: durOut * 0.75, easing: out, delay, fill: 'forwards' },
  );
  gone.onfinish = () => {
    ghost.remove();
    if (!hadPosition) badge.style.removeProperty('position');
  };
  if (check) {
    check.animate(
      [
        { opacity: 0, filter: `blur(${blur}px)`, transform: 'scale(.2) rotate(-28deg)' },
        { opacity: 1, filter: 'blur(0px)', transform: 'none' },
      ],
      { duration: durSpring, easing: spring, delay: delay + CHECK_LEAD_MS, fill: 'backwards' },
    );
  }
}
