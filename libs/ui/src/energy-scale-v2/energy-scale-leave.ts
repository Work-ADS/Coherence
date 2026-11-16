import { prefersReducedMotion } from '../motion-v2';

const read = (name: string, fallback: string): string => {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  } catch {
    return fallback;
  }
};

/**
 * Exit for an energy scale (or a grade picker): each letter pops up 14% then
 * shrinks and blurs away on the exit curve, staggered from the far end. Resolves
 * when done; at once under reduced motion. Port of the DS `energyScaleLeave`.
 */
export function energyScaleLeave(root: HTMLElement | null | undefined, selector = '.afi-energy-label-v2'): Promise<void> {
  if (!root) return Promise.resolve();
  const els = Array.from(root.querySelectorAll<HTMLElement>(selector));
  const n = els.length;
  const first = els[0];
  if (!first || prefersReducedMotion() || !first.animate) return Promise.resolve();
  const up = read('--mo-ease-out', 'cubic-bezier(.16,1,.3,1)');
  const down = read('--mo-ease-exit', 'cubic-bezier(.7,0,.15,1)');
  const runs = els.map((el, i) => {
    const o = parseFloat(getComputedStyle(el).opacity);
    const o0 = Number.isNaN(o) ? 1 : o;
    return el.animate(
      [
        { transform: 'scale(1)', opacity: o0, filter: 'blur(0px)', easing: up },
        { transform: 'scale(1.14)', opacity: o0, filter: 'blur(0px)', offset: 0.3, easing: down },
        { transform: 'scale(.4)', opacity: 0, filter: 'blur(4px)' },
      ],
      { duration: 460, delay: (n - 1 - i) * 28, fill: 'both' },
    ).finished;
  });
  return Promise.all(runs).then(
    () => undefined,
    () => undefined,
  );
}
