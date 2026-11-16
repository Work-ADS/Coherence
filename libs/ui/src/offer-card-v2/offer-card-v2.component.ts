import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * OfferCard — identity v2 (foundations-modern).
 *
 * The one highlighted product offer on a page: action-colour frame, the `band`
 * on top, an optional `intro` strip under the band (grey, secondary text: the
 * condition of the offer), an optional centred `title` and any projected
 * content. One per page at most. A `<section>` labelled by the band text.
 */
@Component({
  selector: 'afi-offer-card-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './offer-card-v2.component.html',
  styleUrls: ['./offer-card-v2.component.scss'],
})
export class OfferCardV2Component {
  readonly band = input<string | null>(null);
  readonly intro = input<string | null>(null);
  readonly title = input<string | null>(null);
  /** Heading level of the title (styling is by class, never by tag). */
  readonly headingLevel = input<2 | 3 | 4 | 5>(3);
}
