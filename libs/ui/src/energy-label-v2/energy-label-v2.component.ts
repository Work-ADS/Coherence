import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output } from '@angular/core';

import type { EnergyLabelV2Size } from './energy-label-v2.variants';

/**
 * EnergyLabel — identity v2 (Afi Apps Design System → EnergyLabel).
 *
 * The A–G energy-certificate grade as a SQUARE chip (rounded corners, never a
 * circle or pill). Colours are the regulatory scale (`--energy-a` … `--energy-g`
 * and `--energy-*-on`), not brand colours. Do not use it as a status pill.
 *
 * Passing `checked` (true/false) turns it into a grade picker radio: unselected
 * 55%, hover 80%, selected 100% with a canvas + primary ring and a spring pick.
 * Wrap the pickers in `role="radiogroup"` and listen to `picked`.
 * Projected content (e.g. a caption) renders after the letter.
 */
@Component({
  selector: 'afi-energy-label-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './energy-label-v2.component.html',
  styleUrls: ['./energy-label-v2.component.scss'],
  host: {
    '[class]': 'hostClass()',
    '[attr.data-grade]': 'grade()',
    '[attr.role]': 'selectable() ? "radio" : null',
    '[attr.aria-checked]': 'selectable() ? checked() : null',
    '[attr.tabindex]': 'selectable() ? 0 : null',
    '(click)': 'pick()',
    '(keydown.enter)': 'pick()',
    '(keydown.space)': 'pick($event)',
  },
})
export class EnergyLabelV2Component {
  readonly grade = input<string>('A');
  readonly size = input<EnergyLabelV2Size>('md');
  /** Scale filler: transparent chip, secondary letter. */
  readonly muted = input<boolean>(false);
  /** Preview-scale dimming (use with `xs`). */
  readonly dim = input<boolean>(false);
  /** Non-null makes the chip a selectable radio. */
  readonly checked = input<boolean | null>(null);

  readonly picked = output<string>();

  protected readonly selectable = computed(() => this.checked() !== null);
  protected readonly hostClass = computed(() => {
    const parts = ['afi-energy-label-v2', `afi-energy-label-v2--${this.size()}`];
    if (this.muted()) parts.push('afi-energy-label-v2--muted');
    if (this.dim()) parts.push('afi-energy-label-v2--dim');
    if (this.selectable()) parts.push('afi-energy-label-v2--select');
    return parts.join(' ');
  });

  protected pick(event?: Event): void {
    if (!this.selectable()) return;
    event?.preventDefault();
    this.picked.emit(this.grade().toUpperCase());
  }
}
