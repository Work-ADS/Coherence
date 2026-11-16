import { ChangeDetectionStrategy, Component, DestroyRef, ViewEncapsulation, inject, input, output, signal } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';
import type { ButtonV2Size, ButtonV2Variant } from '../button-v2/button-v2.variants';

interface Wave {
  key: number;
  x: number;
  y: number;
  size: number;
}

let waveKey = 0;

/**
 * RippleButton — identity v2 (Afi Apps Design System → RippleButton).
 *
 * Button v2 plus a click ripple for marketing and engagement actions: a wave
 * spawns at the pointer, scales up and fades. One ripple per click, removed when
 * its animation ends. Use on landing and campaign surfaces, not in app chrome.
 * `rippleColor` is any CSS colour (default: translucent inverse); `duration` in ms
 * (default: the `--motion-duration-slow` token). The wave is dropped under
 * reduced motion.
 */
@Component({
  selector: 'afi-ripple-button-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component],
  templateUrl: './ripple-button-v2.component.html',
  styleUrls: ['./ripple-button-v2.component.scss'],
  host: { class: 'afi-ripple-button-v2-host' },
})
export class RippleButtonV2Component {
  readonly variant = input<ButtonV2Variant>('primary');
  readonly size = input<ButtonV2Size>('md');
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);
  readonly rippleColor = input<string | null>(null);
  readonly duration = input<number | null>(null);

  readonly clicked = output<{ event: MouseEvent }>();

  protected readonly waves = signal<Wave[]>([]);
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach((t) => clearTimeout(t)));
  }

  protected spawn(payload: { event: MouseEvent }): void {
    const e = payload.event;
    const el = e.currentTarget as HTMLElement | null;
    if (el) {
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const key = ++waveKey;
      this.waves.update((w) => [...w, { key, x: e.clientX - r.left - size / 2, y: e.clientY - r.top - size / 2, size }]);
      const t = setTimeout(() => {
        this.timers.delete(t);
        this.waves.update((w) => w.filter((x) => x.key !== key));
      }, this.duration() ?? this.tokenMs());
      this.timers.add(t);
    }
    this.clicked.emit(payload);
  }

  private tokenMs(): number {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--motion-duration-slow').trim();
      const n = parseFloat(v);
      if (!Number.isFinite(n)) return 600;
      return /ms$/.test(v) ? n : n * 1000;
    } catch {
      return 600;
    }
  }
}
