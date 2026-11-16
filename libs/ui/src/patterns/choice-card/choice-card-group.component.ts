import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { ChoiceCardComponent } from './choice-card.component';
import type { ChoiceCardOption } from './choice-card.component';

let nextId = 0;

/**
 * ChoiceCardGroup — a group of `afi-choice-card`s as one radio group. `columns`
 * is 3 by default and one column on phones. `value` is two-way.
 */
@Component({
  selector: 'afi-choice-card-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ChoiceCardComponent, NgTemplateOutlet],
  host: {
    class: 'afi-choice-group',
    role: 'radiogroup',
    '[attr.aria-label]': 'label()',
    '[style.--choice-columns]': 'columns()',
  },
  template: `
    @for (o of options(); track o.value) {
      <afi-choice-card
        [title]="o.title"
        [help]="o.help ?? null"
        [value]="o.value"
        [name]="resolvedName"
        [disabled]="o.disabled ?? false"
        [hasMedia]="!!o.media"
        [checked]="value() === o.value"
        (picked)="value.set($event)"
      >
        @if (o.media) {
          <ng-container ngProjectAs="[slot=media]"><ng-container [ngTemplateOutlet]="o.media" /></ng-container>
        }
      </afi-choice-card>
    }
  `,
})
export class ChoiceCardGroupComponent {
  readonly label = input<string | null>(null);
  readonly name = input<string | null>(null);
  readonly options = input<readonly ChoiceCardOption[]>([]);
  readonly value = model<string | null>(null);
  readonly columns = input<number>(3);

  private readonly fallbackName = `afi-choice-${nextId++}`;
  get resolvedName(): string {
    return this.name() ?? this.fallbackName;
  }
}
