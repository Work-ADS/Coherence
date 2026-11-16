import { prefersReducedMotion } from '../motion-v2';

const read = (name: string, fallback: string): string => {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  } catch {
    return fallback;
  }
};

/**
 * The Copiar → Copiado swap: the icon and the label blur in. "Copiado" arrives on
 * the 1000 ms spring (rise + scale), "Copiar" returns with a 400 ms ease-out.
 * Nothing animates under reduced motion. Port of the DS `copyCodeSwap`.
 */
export function copyCodeSwap(root: HTMLElement | null | undefined, copied: boolean): void {
  if (!root || prefersReducedMotion()) return;
  const spring = read('--mo-ease-out-spring', 'cubic-bezier(.34,1.35,.5,1)');
  const out = read('--mo-ease-out', 'cubic-bezier(.16,1,.3,1)');
  root.querySelectorAll<HTMLElement>('[class*="__icon"], [class*="btn-v2__label"]').forEach((el) => {
    if (!el.animate) return;
    if (!/__icon/.test(el.className)) el.style.display = 'inline-block';
    if (copied) {
      el.animate(
        [
          { opacity: 0, filter: 'blur(6px)', transform: 'scale(.82) translateY(5px)' },
          { opacity: 1, filter: 'blur(0px)', transform: 'none' },
        ],
        { duration: 1000, easing: spring },
      );
    } else {
      el.animate(
        [
          { opacity: 0, filter: 'blur(5px)' },
          { opacity: 1, filter: 'blur(0px)' },
        ],
        { duration: 400, easing: out },
      );
    }
  });
}
