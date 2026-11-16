import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  isDevMode,
  OnInit,
  output,
  TemplateRef,
} from '@angular/core';

import { FieldHelpComponent } from '../field-help';
import { FieldRevealComponent } from '../field-reveal';

import type { SwitchSize } from './switch.variants';

let nextId = 0;

/**
 * Switch primitive.
 *
 * Uses `<button role="switch">` for correct SR announcement.
 * Thumb slides with a transition that respects `prefers-reduced-motion`.
 *
 * Opt-in reveal: an `<ng-template #reveal>` holds the fields the switch opens.
 * While the switch is on they show under one dashed guide (`afi-field-reveal`)
 * dropping from the centre of the track; the switch gets `aria-expanded` and
 * `aria-controls`. Without the template the switch is exactly what it was.
 */
@Component({
  selector: 'afi-switch',
  standalone: true,
  imports: [NgTemplateOutlet, FieldHelpComponent, FieldRevealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './switch.component.html',
  styleUrls: ['./switch.component.scss'],
  host: {
    '[class.afi-switch-host--reveal]': 'hasReveal()',
  },
})
export class SwitchComponent implements OnInit {
  readonly checked = input<boolean>(false);
  readonly size = input<SwitchSize>('md');
  readonly label = input<string | null>(null);
  readonly hint = input<string | null>(null);
  /** ⓘ after the label: help text in a tooltip (see `afi-field-help`). Pressing it never toggles the switch. */
  readonly help = input<string | null>(null);
  readonly helpLabel = input<string | null>(null);
  readonly disabled = input<boolean>(false);
  readonly ariaLabel = input<string | null>(null);

  readonly checkedChange = output<boolean>();

  /** Fields the switch opens, rendered through `afi-field-reveal` while it is on. */
  readonly revealTpl = contentChild<TemplateRef<unknown>>('reveal');

  readonly switchId = `afi-switch-${nextId++}`;
  readonly hintId = `${this.switchId}-hint`;
  readonly labelTextId = `${this.switchId}-label`;

  readonly revealId = `${this.switchId}-reveal`;

  readonly hasReveal = computed(() => this.revealTpl() !== undefined);

  /** Centre of the track from the switch's left edge: half of the track width. */
  readonly revealInset = computed(() =>
    this.size() === 'sm' ? 'var(--dimension-4)' : 'var(--dimension-5)',
  );

  readonly describedBy = computed(() => (this.hint() ? this.hintId : null));

  readonly rootClasses = computed(() => {
    const parts = ['afi-switch', `afi-switch--${this.size()}`];
    if (this.disabled()) parts.push('afi-switch--disabled');
    return parts.join(' ');
  });

  readonly trackClasses = computed(() => {
    const parts = ['afi-switch__track', `afi-switch__track--${this.size()}`];
    if (this.checked()) parts.push('afi-switch__track--on');
    return parts.join(' ');
  });

  readonly thumbClasses = computed(() => {
    const parts = ['afi-switch__thumb', `afi-switch__thumb--${this.size()}`];
    if (this.checked()) parts.push('afi-switch__thumb--on');
    return parts.join(' ');
  });

  ngOnInit(): void {
    if (isDevMode() && !this.label() && !this.ariaLabel()) {
      console.warn(
        `[afi-switch] Switch "${this.switchId}" has neither label nor ariaLabel. ` +
          'Provide at least one for accessibility.',
      );
    }
  }

  onToggle(): void {
    if (this.disabled()) return;
    this.checkedChange.emit(!this.checked());
  }
}
