import { ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, computed, inject, input } from '@angular/core';

import { EnergyLabelV2Component } from '../energy-label-v2/energy-label-v2.component';
import type { EnergyLabelV2Size } from '../energy-label-v2/energy-label-v2.variants';
import { energyScaleLeave } from './energy-scale-leave';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'] as const;

/**
 * EnergyScale — identity v2 (Afi Apps Design System → EnergyScale).
 *
 * The A–G row built from EnergyLabel chips: `from` (md, the grade now, outlined)
 * and `to` (lg, the grade after the reform, springs in) are lit; the rest are
 * muted fillers that blur with distance. Captions sit under their letter.
 * Entrance: letters fade in, then the `to` chip pops on the spring.
 *
 * Variants: `fill` (small letters share the free width as flat chips),
 * `inverse` (for a dark or action-colour surface), `still` (no entrance, for a
 * page that plays its own). Call `leave()` before removing the node to play
 * the exit (see `energyScaleLeave`). Reduced motion: nothing animates.
 */
@Component({
  selector: 'afi-energy-scale-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [EnergyLabelV2Component],
  templateUrl: './energy-scale-v2.component.html',
  styleUrls: ['./energy-scale-v2.component.scss'],
  host: { class: 'afi-energy-scale-v2-host' },
})
export class EnergyScaleV2Component {
  readonly from = input<string>('E');
  readonly to = input<string>('B');
  readonly fromLabel = input<string | null>('Ahora');
  readonly toLabel = input<string | null>('Tras la reforma');
  /** Overrides the generated accessible name. */
  readonly label = input<string | null>(null);
  readonly fill = input<boolean>(false);
  readonly inverse = input<boolean>(false);
  readonly still = input<boolean>(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly letters = LETTERS;
  protected readonly f = computed(() => this.from().toUpperCase());
  protected readonly t = computed(() => this.to().toUpperCase());
  protected readonly ariaText = computed(() => this.label() ?? `Pasas de la etiqueta ${this.f()} a la ${this.t()}`);
  protected readonly classes = computed(() => {
    const parts = ['afi-energy-scale-v2'];
    if (this.fill()) parts.push('afi-energy-scale-v2--fill');
    if (this.inverse()) parts.push('afi-energy-scale-v2--inverse');
    if (this.still()) parts.push('afi-energy-scale-v2--still');
    return parts.join(' ');
  });

  protected isTo(l: string): boolean {
    return l === this.t();
  }
  protected isFrom(l: string): boolean {
    return !this.isTo(l) && l === this.f();
  }
  protected sizeOf(l: string): EnergyLabelV2Size {
    return this.isTo(l) ? 'lg' : this.isFrom(l) ? 'md' : 'sm';
  }
  protected captionOf(l: string): string | null {
    return this.isTo(l) ? this.toLabel() : this.isFrom(l) ? this.fromLabel() : null;
  }
  protected distance(l: string): number {
    return Math.abs(LETTERS.indexOf(l as (typeof LETTERS)[number]) - LETTERS.indexOf(this.t() as (typeof LETTERS)[number]));
  }
  protected itemClass(l: string): string {
    return this.isTo(l) ? 'afi-energy-scale-v2__item afi-energy-scale-v2__item--to' : this.isFrom(l) ? 'afi-energy-scale-v2__item afi-energy-scale-v2__item--from' : 'afi-energy-scale-v2__item';
  }

  /** Plays the exit; resolves when done (at once under reduced motion). */
  leave(): Promise<void> {
    return energyScaleLeave(this.host.nativeElement);
  }
}
