import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SegmentedControlComponent, SparklineComponent } from '@coherence/ui';
import type { SparklineType } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Series (last bar, line)', token: '--chart-data-primary', semantic: '--chart-data-primary', primitive: '--color-afi-azul-profundo-500' },
      { property: 'Preceding bars', token: '--chart-data-primary-subtle', semantic: '--chart-data-primary-subtle', primitive: '32 % of primary' },
      { property: 'At or above zero', token: '--chart-value-positive', semantic: '--chart-value-positive', primitive: '--color-data-viz-positive-default' },
      { property: 'Below zero', token: '--chart-value-negative', semantic: '--chart-value-negative', primitive: '--color-data-viz-negative-default' },
      { property: 'Objective line', token: '--chart-annotation-ink', semantic: '--chart-annotation-ink', primitive: '--color-data-viz-neutral-annotation' },
      { property: 'Objective casing', token: '--chart-annotation-ink-inverse', semantic: '--chart-annotation-ink-inverse', primitive: '--color-data-viz-neutral-annotation-inverse' },
      { property: 'Label plate', token: '--surface-default', semantic: '--surface-default', primitive: '--color-base-white' },
      { property: 'Bar corner', token: '--radius-chart-bar', semantic: '--radius-chart-bar', primitive: '2px (read in script)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Label', token: '--type-body-sm-600', semantic: '--type-body-sm-600', primitive: '12px / 16px / 600' },
      { property: 'Line width', token: '--dimension-0-5', semantic: '--dimension-0-5', primitive: '2px' },
      { property: 'Objective casing', token: '--dimension-0-75', semantic: '--dimension-0-75', primitive: '3px' },
      { property: 'Objective line', token: '--dimension-0-25', semantic: '--dimension-0-25', primitive: '1px' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto' },
    ],
  },
];

const TYPE_OPTIONS = [
  { value: 'bar', label: 'bar' },
  { value: 'line', label: 'line' },
];

@Component({
  selector: 'site-sparkline-page',
  standalone: true,
  imports: [RouterLink, SparklineComponent, SegmentedControlComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sparkline.page.html',
  styleUrl: './sparkline.page.scss',
})
export class SparklinePage {
  readonly type = signal<SparklineType>('bar');
  readonly typeOptions = TYPE_OPTIONS;
  readonly tokenCategories = TOKEN_CATEGORIES;

  readonly flows = [12, 18, 15, 22, 28, 24, 31, 36, 33, 40, 44, 52];
  readonly signed = [8, 14, -6, 10, -12, 9, 16, -4, 12];
  readonly wealth = [210, 260, 330, 410, 520, 640, 790, 960, 1120, 1260, 1390];
}
