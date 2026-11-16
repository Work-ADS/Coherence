import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';
import type { ButtonV2Size } from '../button-v2/button-v2.variants';

export type SlideButtonV2Appearance = 'filled' | 'outline';
export type SlideButtonV2Shape = 'pill' | 'rounded';

/**
 * SlideButton — identity v2 (Afi Apps Design System → SlideButton).
 *
 * A pill button whose hover state fills left to right: a layer slides in under
 * the label (clip-path, no layout shift) and the label colour flips part-way
 * through. Wraps Button v2 (sizes, `disabled`, `loading`, icon slots, focus ring).
 * `filled` (default): brand fill, `--brand-accent` slides in. `outline`: brand
 * stroke + label on a transparent pill, the brand fill slides in. `shape="rounded"`
 * uses the control radius. Applies on pointer devices that hover, and while
 * pressed; under reduced motion the colour changes instantly with no slide.
 */
@Component({
  selector: 'afi-slide-button-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component],
  templateUrl: './slide-button-v2.component.html',
  styleUrls: ['./slide-button-v2.component.scss'],
  host: { class: 'afi-slide-button-v2-host' },
})
export class SlideButtonV2Component {
  readonly appearance = input<SlideButtonV2Appearance>('filled');
  readonly shape = input<SlideButtonV2Shape>('pill');
  readonly size = input<ButtonV2Size>('md');
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);

  readonly clicked = output<{ event: MouseEvent }>();

  protected readonly classes = computed(() => {
    const parts = ['afi-slide-button-v2', `afi-slide-button-v2--${this.appearance()}`];
    if (this.shape() === 'rounded') parts.push('afi-slide-button-v2--rounded');
    return parts.join(' ');
  });
}
