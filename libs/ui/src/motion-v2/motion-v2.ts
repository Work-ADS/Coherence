/**
 * Motion + layout helpers — identity v2 (foundations-modern).
 *
 * Framework-free ports of the Afi Apps Design System helpers (`helpers.md`):
 * `closeWithMotion` / `openWithMotion` (exit motion), `appBarsOffset` /
 * `observeAppBars` (sticky-bar offsets) and `scrollThreshold`. The Angular
 * presence helper lives in `presence-v2.ts`.
 *
 * Every duration, easing and distance is read from the `foundations-modern`
 * custom properties at call time (`--mo-dur-exit`, `--mo-ease-exit`,
 * `--dimension-*`, …). The literal fallbacks below only apply when the helper
 * runs outside a `[data-foundation="modern"]` scope, where no token exists.
 */

export type CloseMotionKind = 'pop' | 'slide' | 'slide-left' | 'fade' | 'fold' | 'drop';

export interface CloseWithMotionOptions {
  /** Exit style. Default: `slide`/`slide-left` for drawers, otherwise `pop`. */
  kind?: CloseMotionKind;
  /** Called once the exit has played (remove the node, `dialog.close()`, …). */
  onDone?: () => void;
  /** Overrides the token duration, in ms. */
  duration?: number;
  /** `fold` only: flex/grid gap to compensate so the page does not settle by the gap. */
  gap?: number;
  /** Extra elements that leave together with `el`. */
  also?: (HTMLElement | null | undefined)[];
}

interface CloseState {
  el: HTMLElement;
  anims: Animation[];
  done: boolean;
  kind: CloseMotionKind;
  promise: Promise<void>;
  resolve: () => void;
  timer?: ReturnType<typeof setTimeout>;
  reversing?: boolean;
  /** Removes the leftover exit state (animations, data attributes). */
  clean?: () => void;
}

type MotionEl = HTMLElement & { __afiClose?: CloseState };

function tok(name: string, fallback: string): string {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  } catch {
    return fallback;
  }
}

function ms(name: string, fallback: string): number {
  const v = tok(name, fallback);
  if (v.endsWith('ms')) return parseFloat(v);
  if (v.endsWith('s')) return parseFloat(v) * 1000;
  return parseFloat(v) || parseFloat(fallback);
}

function px(v: string): number {
  return parseFloat(v) || 0;
}

export function prefersReducedMotion(): boolean {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function snapshot(el: Element) {
  const c = getComputedStyle(el);
  return {
    opacity: c.opacity,
    translate: c.translate || 'none',
    scale: c.scale || 'none',
    filter: c.filter || 'none',
  };
}

function kindOf(el: HTMLElement, kind?: CloseMotionKind): CloseMotionKind {
  if (kind) return kind;
  const c = typeof el.className === 'string' ? el.className : '';
  if (/afi-drawer/.test(c)) return /--left/.test(c) ? 'slide-left' : 'slide';
  return 'pop';
}

/**
 * Plays the exit (`--mo-dur-exit` on `--mo-ease-exit`), then calls `onDone`.
 * Sets `data-state="closing"` while it leaves. Reduced motion: `onDone` runs at once.
 */
export function closeWithMotion(
  el: HTMLElement | null | undefined,
  opts: CloseWithMotionOptions = {},
): Promise<void> {
  if (!el) {
    opts.onDone?.();
    return Promise.resolve();
  }
  const node = el as MotionEl;
  if (node.__afiClose) return node.__afiClose.promise;
  if (prefersReducedMotion()) {
    opts.onDone?.();
    return Promise.resolve();
  }

  const kind = kindOf(node, opts.kind);
  const dur = opts.duration || (kind === 'fold' ? ms('--mo-dur-fold', '450ms') : ms('--mo-dur-exit', '300ms'));
  const ease =
    kind === 'fold'
      ? tok('--mo-ease-in-out', 'cubic-bezier(.7,0,.15,1)')
      : tok('--mo-ease-exit', 'cubic-bezier(.7,0,.15,1)');
  const timing: KeyframeAnimationOptions = { duration: dur, easing: ease, fill: 'forwards' };

  let resolve!: () => void;
  const promise = new Promise<void>((r) => (resolve = r));
  const st: CloseState = { el: node, anims: [], done: false, kind, promise, resolve };

  node.setAttribute('data-motion-js', '');
  node.setAttribute('data-state', 'closing');

  const target: HTMLElement =
    node.tagName === 'DIALOG' && !/afi-drawer/.test(node.className)
      ? (node.querySelector('[class*="__panel"],.afi-dialog') as HTMLElement | null) || node
      : node;
  const from = snapshot(target);
  target.getAnimations().forEach((a) => a.cancel());

  const rise = px(tok('--dimension-1', '4px'));
  const side = px(tok('--dimension-14', '56px'));
  const blur = px(tok('--motion-reveal-blur-light', '4px')) / 2;
  const popTo = { opacity: 0, translate: `0 ${-rise}px`, scale: '.98', filter: `blur(${blur}px)` };

  let kf: Keyframe[];
  if (kind === 'fold') {
    const cs = getComputedStyle(node);
    const gap = opts.gap && opts.gap > 0 ? opts.gap : 0;
    const closed = {
      height: '0px',
      marginTop: gap ? `${-gap}px` : '0px',
      marginBottom: '0px',
      paddingTop: '0px',
      paddingBottom: '0px',
      borderTopWidth: '0px',
      borderBottomWidth: '0px',
      opacity: 0,
      filter: 'blur(8px)',
      translate: '0 -16px',
      overflow: 'hidden',
    };
    const open = {
      height: `${node.offsetHeight}px`,
      marginTop: cs.marginTop,
      marginBottom: cs.marginBottom,
      paddingTop: cs.paddingTop,
      paddingBottom: cs.paddingBottom,
      borderTopWidth: cs.borderTopWidth,
      borderBottomWidth: cs.borderBottomWidth,
      opacity: 1,
      filter: 'blur(0px)',
      translate: '0 0',
      overflow: 'hidden',
    };
    kf = [open, closed];
  } else {
    const to =
      kind === 'slide'
        ? { opacity: 0, translate: `${side}px 0`, scale: 'none', filter: 'none' }
        : kind === 'slide-left'
          ? { opacity: 0, translate: `${-side}px 0`, scale: 'none', filter: 'none' }
          : kind === 'fade'
            ? { opacity: 0, translate: from.translate, scale: from.scale, filter: from.filter }
            : kind === 'drop'
              ? // Back to the toast's resting (hidden) pose: down, smaller, blurred.
                {
                  opacity: 0,
                  translate: `0 ${px(tok('--dimension-7', '28px'))}px`,
                  scale: '.92',
                  filter: `blur(${blur * 3}px)`,
                }
              : popTo;
    kf = [from, to];
  }
  st.anims.push(target.animate(kf, timing));

  for (const other of opts.also ?? []) {
    if (!other) continue;
    const f2 = snapshot(other);
    other.getAnimations().forEach((a) => a.cancel());
    st.anims.push(other.animate([f2, popTo], timing));
  }

  if (node.tagName === 'DIALOG') {
    try {
      st.anims.push(
        node.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: dur,
          easing: ease,
          fill: 'forwards',
          pseudoElement: '::backdrop',
        }),
      );
    } catch {
      /* ::backdrop animation unsupported — the panel exit still plays */
    }
  }

  const finish = () => {
    if (st.done) return;
    st.done = true;
    clearTimeout(st.timer);
    const clean = () => {
      if (node.__afiClose === st) {
        st.anims.forEach((a) => {
          try {
            a.cancel();
          } catch {
            /* already cancelled */
          }
        });
        node.removeAttribute('data-state');
        node.removeAttribute('data-motion-js');
        delete node.__afiClose;
      }
    };
    st.clean = clean;
    try {
      opts.onDone?.();
    } finally {
      // After the node has updated; the timer is the fallback for a page whose frames are paused.
      requestAnimationFrame(() => requestAnimationFrame(clean));
      setTimeout(clean, 120);
    }
    st.resolve();
  };

  // A timeout guarantees onDone even if the browser never finishes the animation.
  st.timer = setTimeout(finish, dur + 120);
  st.anims[0]!.onfinish = finish;
  node.__afiClose = st;
  return promise;
}

/** Reverses a running exit from where it is (no jump) when the element reopens before it left. */
export function openWithMotion(el: HTMLElement | null | undefined): Promise<void> {
  const node = el as MotionEl | null | undefined;
  const st = node?.__afiClose;
  if (!node || !st) return Promise.resolve();
  if (st.done) {
    // The exit already finished but its cleanup has not run yet: flush it so a reopened node is not left invisible.
    st.clean?.();
    return Promise.resolve();
  }
  clearTimeout(st.timer);
  st.reversing = true;
  return new Promise<void>((res) => {
    const back = () => {
      if (node.__afiClose !== st) return res();
      st.anims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          /* already cancelled */
        }
      });
      node.removeAttribute('data-state');
      node.removeAttribute('data-motion-js');
      delete node.__afiClose;
      res();
    };
    st.anims.forEach((a) => {
      a.onfinish = null;
      a.reverse();
    });
    st.anims[0]!.onfinish = back;
    st.timer = setTimeout(back, 600);
  });
}

// ── Layout ──────────────────────────────────────────────────────────────────

export interface AppBarsOffsetOptions {
  /** Element that receives `--hdr-h` / `--sh-h`. Default: `document.documentElement`. */
  target?: HTMLElement;
}

export interface AppBarsOffset {
  hdr: number;
  bar: number;
  sh: number;
}

function phoneWidth(): boolean {
  return !!(window.matchMedia && window.matchMedia('(max-width: 560px)').matches);
}

/**
 * Measures the sticky app bars once under `root` and publishes `--hdr-h`
 * (header height) and `--sh-h` (header + the bar under it) on `target`.
 */
export function appBarsOffset(
  root?: ParentNode | null,
  opts: AppBarsOffsetOptions = {},
): AppBarsOffset {
  const scope: ParentNode = root && 'querySelector' in root ? root : document;
  const target = opts.target ?? document.documentElement;
  const hd = scope.querySelector<HTMLElement>('.afi-app-header-v2');
  const bar = scope.querySelector<HTMLElement>('.afi-stepper-bar-v2');
  const sp = scope.querySelector<HTMLElement>('.afi-step-progress-v2__bar');
  const wrap = sp?.parentElement;
  const hdr = hd ? hd.getBoundingClientRect().height : 0;
  const replaced =
    !!sp &&
    phoneWidth() &&
    (wrap?.getAttribute('data-visible') === 'true' || (!!bar && bar.getAttribute('data-compact') === 'true'));
  const under = replaced ? sp!.offsetHeight : bar ? bar.getBoundingClientRect().height : 0;
  target.style.setProperty('--hdr-h', `${hdr}px`);
  target.style.setProperty('--sh-h', `${hdr + under}px`);
  return { hdr, bar: under, sh: hdr + under };
}

/** `appBarsOffset` kept up to date when the bars change height. Returns a stop function. */
export function observeAppBars(root?: ParentNode | null, opts: AppBarsOffsetOptions = {}): () => void {
  const scope: ParentNode = root && 'querySelector' in root ? root : document;
  let raf = 0;
  let ro: ResizeObserver | null = null;
  const queue = () => {
    if (!raf) {
      raf = requestAnimationFrame(() => {
        raf = 0;
        appBarsOffset(scope, opts);
      });
    }
  };
  const bind = () => {
    ro?.disconnect();
    if (typeof ResizeObserver === 'undefined') return;
    ro = new ResizeObserver(queue);
    scope
      .querySelectorAll('.afi-app-header-v2, .afi-stepper-bar-v2, .afi-step-progress-v2__bar')
      .forEach((n) => ro!.observe(n));
  };
  appBarsOffset(scope, opts);
  bind();
  const mo = typeof MutationObserver !== 'undefined' ? new MutationObserver(() => { bind(); queue(); }) : null;
  mo?.observe(scope instanceof Document ? scope.body : (scope as Node), {
    attributes: true,
    attributeFilter: ['data-compact', 'data-visible'],
    childList: true,
    subtree: true,
  });
  window.addEventListener('resize', queue);
  return () => {
    window.removeEventListener('resize', queue);
    mo?.disconnect();
    ro?.disconnect();
    if (raf) cancelAnimationFrame(raf);
  };
}

export interface ScrollThresholdOptions {
  /** Scroll offset (px) past which `onChange(true)` fires. Default 80. */
  on?: number;
  /** Scroll offset (px) under which `onChange(false)` fires. Default 24. */
  off?: number;
  /** Scroll container. Default `window`. */
  target?: Window | HTMLElement;
}

export type ScrollThresholdStop = (() => void) & { sync: () => void };

/**
 * Scroll hysteresis: `onChange(true)` once the scroll passes `on`,
 * `onChange(false)` once it is back under `off` (no flicker at the edge).
 * Evaluates once at start. Returns a stop function; `stop.sync()` re-evaluates.
 */
export function scrollThreshold(
  onChange: (past: boolean) => void,
  opts: ScrollThresholdOptions = {},
): ScrollThresholdStop {
  const on = opts.on ?? 80;
  const off = opts.off ?? 24;
  const target = opts.target ?? window;
  let state = false;
  const read = () =>
    target === window ? window.scrollY || window.pageYOffset || 0 : (target as HTMLElement).scrollTop || 0;
  const sync = () => {
    const y = read();
    const next = state ? y > off : y > on;
    if (next !== state) {
      state = next;
      onChange(state);
    }
  };
  target.addEventListener('scroll', sync, { passive: true });
  sync();
  const stop = (() => target.removeEventListener('scroll', sync)) as ScrollThresholdStop;
  stop.sync = sync;
  return stop;
}
