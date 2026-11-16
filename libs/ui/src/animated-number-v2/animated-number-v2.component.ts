import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

import { prefersReducedMotion } from '../motion-v2';

/**
 * AnimatedNumber — identity v2 (foundations-modern).
 *
 * A figure that counts from its previous value to the new one (ease-out,
 * `--motion-duration-move`), tabular figures so the width never jitters. Screen
 * readers get the final value only (the animated copy is `aria-hidden`).
 * Reduced motion: no count. `format(v)` formats each frame (default `es-ES`
 * with `decimals`).
 */
@Component({
  selector: 'afi-animated-number-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './animated-number-v2.component.html',
  styleUrls: ['./animated-number-v2.component.scss'],
})
export class AnimatedNumberV2Component {
  readonly value = input<number>(0);
  readonly decimals = input<number>(0);
  readonly format = input<((v: number) => string) | null>(null);
  /** Count duration in ms; defaults to the `--motion-duration-move` token. */
  readonly duration = input<number | null>(null);
  readonly prefix = input<string>('');
  readonly suffix = input<string>('');

  private readonly shown = signal<number | null>(null);
  private raf = 0;
  private from = 0;
  private started = false;

  readonly fmt = (v: number): string => {
    const f = this.format();
    if (f) return f(v);
    const d = this.decimals();
    return Number(v).toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
  };

  readonly animated = computed(() => {
    const p = Math.pow(10, this.decimals());
    const v = this.shown() ?? this.value();
    return this.fmt(Math.round(v * p) / p);
  });
  readonly final = computed(() => this.fmt(this.value()));

  constructor() {
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.raf));

    effect(() => {
      const end = Number(this.value()) || 0;
      untracked(() => {
        cancelAnimationFrame(this.raf);
        if (!this.started) {
          this.started = true;
          this.from = end;
          this.shown.set(end);
          return;
        }
        const start = this.from;
        if (prefersReducedMotion() || start === end) {
          this.from = end;
          this.shown.set(end);
          return;
        }
        const d = this.duration() || this.tokenDuration();
        let t0: number | undefined;
        const step = (now: number) => {
          t0 ??= now;
          const k = Math.min(1, (now - t0) / d);
          const e = 1 - Math.pow(1 - k, 3);
          const v = start + (end - start) * e;
          this.from = v;
          this.shown.set(k < 1 ? v : end);
          if (k < 1) this.raf = requestAnimationFrame(step);
          else this.from = end;
        };
        this.raf = requestAnimationFrame(step);
      });
    });
  }

  private tokenDuration(): number {
    try {
      const t = getComputedStyle(document.documentElement).getPropertyValue('--motion-duration-move').trim();
      if (t.endsWith('ms')) return parseFloat(t) || 0;
      if (t.endsWith('s')) return parseFloat(t) * 1000 || 0;
    } catch {
      /* no document — fall through */
    }
    return 800;
  }
}
