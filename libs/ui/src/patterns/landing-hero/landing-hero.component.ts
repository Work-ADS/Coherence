import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

import { TagV2Component } from '../../tag-v2/tag-v2.component';

export interface LandingHeroStep {
  title: string;
  description?: string;
}

/**
 * LandingHero — pattern (Afi Apps Design System → Patterns → LandingHero).
 *
 * The Sarevi landing ("Dos columnas"). Left: an optional `eyebrow` (an
 * `afi-tag-v2`), the `title`, the `lead` and the `steps` as a vertical timeline
 * (the first step marked). Right: the `question` and the choices (default slot:
 * media cards with a horizontal layout and an `afi-property-model`), then an
 * optional `[slot=footer]` (`afi-prompt-link-v2` "¿Tiene una simulación
 * anterior?"). One column on narrow screens.
 */
@Component({
  selector: 'afi-landing-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [TagV2Component],
  templateUrl: './landing-hero.component.html',
  styleUrls: ['./landing-hero.component.scss'],
  host: { class: 'afi-landing-hero' },
})
export class LandingHeroComponent {
  readonly eyebrow = input<string | null>(null);
  readonly title = input.required<string>();
  /** Heading level of the title. `1` for a real landing page; default `2` so the pattern never adds a second page h1. Styling is by class, not tag. */
  readonly headingLevel = input<1 | 2 | 3 | 4>(2);
  readonly lead = input<string | null>(null);
  readonly steps = input<readonly LandingHeroStep[]>([]);
  readonly question = input<string | null>(null);
}
