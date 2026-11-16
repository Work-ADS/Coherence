import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';
import type { ButtonV2Size } from '../button-v2/button-v2.variants';

export type OrbButtonV2Motion = 'spin' | 'nudge' | 'none';

/**
 * OrbButton — identity v2 (Afi Apps Design System → OrbButton).
 *
 * The "super primary" call to action: a pill whose label is followed by a
 * circular orb flush with the pill's right end, holding a glyph (default: a
 * 4-point sparkle; project your own into `[slot=icon]`). Wraps Button v2, so the
 * four sizes, `disabled` and the focus ring are shared; `loading` shows a spinner
 * in the orb. Colours come from brand roles with Modern fallbacks:
 * `--brand-background-default` pill, `--brand-content-default` label,
 * `--brand-accent` orb, `--brand-accent-content` glyph.
 *
 * Hover / focus: the orb grows 8% and the glyph turns a quarter (`motion="spin"`,
 * default for the sparkle) or nudges (`motion="nudge"`, default for a custom
 * icon) on the 1000 ms spring; `none` keeps only the growth. All movement is
 * removed under reduced motion. Use it once per surface.
 */
@Component({
  selector: 'afi-orb-button-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component],
  templateUrl: './orb-button-v2.component.html',
  styleUrls: ['./orb-button-v2.component.scss'],
  host: { class: 'afi-orb-button-v2-host' },
})
export class OrbButtonV2Component {
  readonly size = input<ButtonV2Size>('md');
  /** Defaults to `nudge` when `hasIcon`, otherwise `spin`. */
  readonly motion = input<OrbButtonV2Motion | null>(null);
  /** Set when a custom glyph is projected into `[slot=icon]`. */
  readonly hasIcon = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly fullWidth = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);

  readonly clicked = output<{ event: MouseEvent }>();

  protected readonly classes = computed(() => {
    const m = this.motion() ?? (this.hasIcon() ? 'nudge' : 'spin');
    const parts = ['afi-orb-button-v2', `afi-orb-button-v2--${this.size()}`];
    if (m !== 'none') parts.push(`afi-orb-button-v2--${m}`);
    if (this.loading()) parts.push('afi-orb-button-v2--loading');
    return parts.join(' ');
  });
}
