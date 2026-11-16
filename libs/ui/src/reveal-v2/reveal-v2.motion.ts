import { closeWithMotion, prefersReducedMotion } from '../motion-v2';

/** Options of `springInV2`. */
export interface SpringInOptions {
  /** Length in CSS px: starts the block with a negative top margin so it grows from under the previous one. */
  lead?: number;
  /** Length in CSS px kept visible outside the box (focus rings, selected rings) at the top and sides while it grows. */
  outset?: number;
}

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

/**
 * Reveal (DS `Reveal.springIn`): the height grows from 0 with blur and a drop, on the
 * spring (`--mo-dur-out-spring` on `--mo-ease-out-spring`), with Web Animations so a
 * re-render cannot cut it. Returns the Animation, or null (reduced motion, no height).
 */
export function springInV2(el: HTMLElement | null | undefined, opts: SpringInOptions = {}): Animation | null {
  if (!el || !el.animate || prefersReducedMotion()) return null;
  const height = el.offsetHeight;
  if (!height) return null;
  const lead = opts.lead ?? 0;
  const outset = opts.outset ?? 0;
  const cs = getComputedStyle(el);
  const blur = tokPx('--motion-reveal-blur-normal', '8px');
  const drop = tokPx('--dimension-4', '16px');
  const to: Keyframe = {
    height: `${height}px`,
    marginTop: cs.marginTop,
    marginBottom: cs.marginBottom,
    paddingTop: cs.paddingTop,
    paddingBottom: cs.paddingBottom,
    borderTopWidth: cs.borderTopWidth,
    borderBottomWidth: cs.borderBottomWidth,
    opacity: 1,
    filter: 'blur(0px)',
    transform: 'none',
    overflow: 'hidden',
  };
  const from: Keyframe = {
    height: '0px',
    marginTop: lead ? `${-lead}px` : '0px',
    marginBottom: '0px',
    paddingTop: '0px',
    paddingBottom: '0px',
    borderTopWidth: '0px',
    borderBottomWidth: '0px',
    opacity: 0,
    filter: `blur(${blur}px)`,
    transform: `translateY(${-drop}px)`,
    overflow: 'hidden',
  };
  if (outset > 0) {
    to['overflow'] = from['overflow'] = 'visible';
    to['clipPath'] = from['clipPath'] = `inset(-${outset}px -${outset}px 0 -${outset}px)`;
  }
  return el.animate([from, to], {
    duration: tokMs('--mo-dur-out-spring', '1000ms'),
    easing: tok('--mo-ease-out-spring', 'cubic-bezier(.34,1.35,.5,1)'),
    fill: 'backwards',
  });
}

/**
 * Reveal (DS `Reveal.foldOut`): folds the element back (`--mo-dur-fold` on ease-in-out:
 * height to 0 with blur and a rise), then calls `onDone`. `gap` (CSS px) cancels the
 * flex/grid gap before the element so the page does not settle at the very end.
 */
export function foldOutV2(el: HTMLElement | null | undefined, opts: { onDone?: () => void; gap?: number } = {}): Promise<void> {
  return closeWithMotion(el, { kind: 'fold', onDone: opts.onDone, gap: opts.gap });
}
