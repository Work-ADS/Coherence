import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/**
 * ResultsRow — pattern (Afi Apps Design System → Patterns → ResumenHero).
 *
 * The first row of the Sarevi Resumen: the hero (1.5 parts) and two comparison
 * cards (1 part each), equal heights; one column on narrow screens. Project
 * `afi-resumen-hero` and `afi-comparison-card` as direct children.
 */
@Component({
  selector: 'afi-results-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: '<ng-content />',
  styleUrls: ['./results-row.component.scss'],
  host: { class: 'afi-results-row' },
})
export class ResultsRowComponent {}
