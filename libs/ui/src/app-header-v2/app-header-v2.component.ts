import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, ViewEncapsulation, computed, effect, inject, input, output, signal } from '@angular/core';

import { scrollThreshold } from '../motion-v2';

/**
 * AppHeader — identity v2 (foundations-modern). DS: AppHeader.
 *
 * The app's top bar: logo, a hairline, the product `name`, an optional centre slot
 * (an `afi-stepper`) and an end slot (reference code). White surface, hairline bottom
 * border, sticky at `--app-header-top`, `z-index` `--z-header`. The host is the bar
 * (`role="banner"`); the brand is a `<button>` (or `<a>` with `brandHref`).
 *
 * Slots: `[slot=logo]` (an `<svg>` or `<img>`), `[slot=middle]`, `[slot=end]`.
 * `flow`: brand | middle centred | end on a three-part grid above 900 px, two rows
 * under it. `stuck`: translucent blurred glass once the page has scrolled under it
 * (`--bar-glass-*`, shared with `afi-stepper-bar-v2`); `autoStuck` toggles it for you
 * with `scrollThreshold` (motion-v2). `compact`: the phone-size paddings, logo and name
 * at any width. Motion: background and border follow `--mo-dur-out` / `--mo-ease-out`.
 */
@Component({
  selector: 'afi-app-header-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet],
  templateUrl: './app-header-v2.component.html',
  styleUrls: ['./app-header-v2.component.scss'],
  host: {
    role: 'banner',
    '[class]': 'hostClass()',
  },
})
export class AppHeaderV2Component {
  readonly name = input<string | null>(null);
  readonly brandLabel = input<string | null>(null);
  readonly brandHref = input<string | null>(null);
  readonly flow = input<boolean>(false);
  readonly stuck = input<boolean>(false);
  /** Turns `stuck` on by itself once the page has scrolled (hysteresis from motion-v2). */
  readonly autoStuck = input<boolean>(false);
  readonly compact = input<boolean>(false);
  readonly brandClicked = output<void>();

  private readonly scrolled = signal(false);
  protected readonly hostClass = computed(() => {
    const parts = ['afi-app-header-v2'];
    if (this.flow()) parts.push('afi-app-header-v2--flow');
    if (this.stuck() || this.scrolled()) parts.push('afi-app-header-v2--stuck');
    if (this.compact()) parts.push('afi-app-header-v2--compact');
    return parts.join(' ');
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    effect((onCleanup) => {
      if (!this.autoStuck()) {
        this.scrolled.set(false);
        return;
      }
      const stop = scrollThreshold((past) => this.scrolled.set(past), { on: 8, off: 2 });
      onCleanup(stop);
    });
    destroyRef.onDestroy(() => this.scrolled.set(false));
  }
}
