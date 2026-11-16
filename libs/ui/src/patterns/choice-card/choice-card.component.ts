import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input, output } from '@angular/core';
import type { TemplateRef } from '@angular/core';

import { CardV2Component } from '../../card-v2/card-v2.component';
import { RadioV2Component } from '../../radio-v2/radio-v2.component';

/**
 * ChoiceCard — pattern (Afi Apps Design System → Patterns → ChoiceCard).
 *
 * A whole-card radio option (Sarevi "Tipo de medidas", "Tipo de vivienda"): an
 * `afi-card-v2` in `choice` mode wrapping an `afi-radio-v2`, so the native radio
 * covers the card and arrow keys move the choice. `hasMedia` + a projected
 * `[slot=media]` (an icon or `afi-property-model`) puts the media on top, moving
 * beside the radio on phones. Use inside `afi-choice-card-group` (shared `name`).
 */
@Component({
  selector: 'afi-choice-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [CardV2Component, RadioV2Component],
  templateUrl: './choice-card.component.html',
  styleUrls: ['./choice-card.component.scss'],
  host: { class: 'afi-choice-card-host' },
})
export class ChoiceCardComponent {
  readonly title = input.required<string>();
  readonly help = input<string | null>(null);
  readonly value = input.required<string>();
  readonly checked = input<boolean>(false);
  readonly name = input<string | null>(null);
  readonly disabled = input<boolean>(false);
  readonly hasMedia = input<boolean>(false);
  /** Emits the card's value when the user picks it. */
  readonly picked = output<string>();

  readonly cardClass = computed(() => (this.hasMedia() ? 'afi-choice-card afi-choice-card--media' : 'afi-choice-card'));

  onSelected(selected: boolean): void {
    if (selected) this.picked.emit(this.value());
  }
}

/** Shape of one option of `afi-choice-card-group`. `media` is rendered in the media slot. */
export interface ChoiceCardOption {
  value: string;
  title: string;
  help?: string;
  disabled?: boolean;
  media?: TemplateRef<unknown>;
}
