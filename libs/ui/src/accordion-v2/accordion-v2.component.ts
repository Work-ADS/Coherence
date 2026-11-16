import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model } from '@angular/core';

import type { AccordionV2Tone } from './accordion-v2.variants';

/**
 * Accordion — identity v2 (foundations-modern).
 *
 * A native `<details>` disclosure for optional detail ("¿Qué es?", "¿Cómo lo
 * calculamos?"). Opens on the spring, closes on the exit curve (pure CSS via
 * `::details-content`). `tone="info"` = blue help tint. Siblings sharing the same
 * `name` open one at a time (native exclusive accordion).
 *
 * `open` is two-way (`[(open)]`). Content is projected (`<p>` / `<ul>` get the
 * DS body styling). Styles use `ViewEncapsulation.None` so they reach projected
 * content; every selector is rooted at `.afi-accordion-v2`.
 */
@Component({
  selector: 'afi-accordion-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './accordion-v2.component.html',
  styleUrls: ['./accordion-v2.component.scss'],
})
export class AccordionV2Component {
  readonly summary = input.required<string>();
  readonly tone = input<AccordionV2Tone>('default');
  /** Native `name` for exclusive groups. */
  readonly name = input<string | null>(null);
  readonly open = model<boolean>(false);

  onToggle(event: Event): void {
    this.open.set((event.currentTarget as HTMLDetailsElement).open);
  }
}
