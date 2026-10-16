import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FigureStripComponent } from '@coherence/ui';
import type { FigureStripItem } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Divider', token: '--border-subtle', semantic: '--border-subtle', primitive: '--color-afi-control-200' },
      { property: 'Label', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-white-900' },
      { property: 'Figure', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black' },
      { property: 'Meta', token: '--foreground-tertiary-default', semantic: '--foreground-tertiary-default', primitive: '--color-afi-control-700' },
      { property: 'Chip ok', token: '--feedback-success-foreground', semantic: '--feedback-success-foreground · --feedback-success-background', primitive: 'success ramp' },
      { property: 'Chip problem', token: '--feedback-error-foreground', semantic: '--feedback-error-foreground · --feedback-error-background', primitive: 'error ramp' },
      { property: 'Cell hover', token: '--surface-hover', semantic: '--surface-hover', primitive: '--color-afi-control-50' },
      { property: 'Focus ring', token: '--border-focus', semantic: '--border-focus', primitive: 'brand focus ramp' },
      { property: 'Hover transition', token: '--duration-fast', semantic: '--duration-fast · --easing-enter', primitive: 'motion' },
      { property: 'Pinned underline', token: '--chart-data-primary', semantic: '--chart-data-primary', primitive: '--color-data-viz-series-1' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Cell padding', token: '--space-md', semantic: '--space-md · --space-lg', primitive: '16px · 24px' },
      { property: 'Figure', token: '--type-title', semantic: '--type-title', primitive: 'responsive' },
      { property: 'Label and line', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '12px / 16px / 400' },
      { property: 'Cell and line gaps', token: '--space-2xs', semantic: '--space-2xs · --space-xs', primitive: '4px · 8px' },
      { property: 'Figure tracking', token: '--tracking-snug', semantic: '--tracking-snug', primitive: 'letter-spacing' },
      { property: 'Pinned underline and focus width', token: '--dimension-0-5', semantic: '--dimension-0-5', primitive: '2px' },
      { property: 'Chip', token: '--type-body-sm-600', semantic: '--type-body-sm-600 · --radius-full · --dimension-0-25', primitive: '12px / 600 · pill · 1px padding' },
      { property: 'Hairline', token: '--border-width-hairline', semantic: '--border-width-hairline', primitive: '1px' },
    ],
  },
];

@Component({
  selector: 'site-figure-strip-page',
  standalone: true,
  imports: [RouterLink, FigureStripComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './figure-strip.page.html',
  styleUrl: './figure-strip.page.scss',
})
export class FigureStripPage {
  readonly tokenCategories = TOKEN_CATEGORIES;
  readonly pinned = signal<number | string | null>(19);

  readonly plain: FigureStripItem[] = [
    { label: 'Aportación anual', value: '12.000 €' },
    { label: 'Horizonte', value: '23 años' },
    { label: 'Rentabilidad prevista', value: '4,0 %' },
  ];

  readonly verdicts: FigureStripItem[] = [
    { label: 'Patrimonio a la jubilación · 67 años', value: '1.388.620 €', tone: 'ok', status: 'Supera el objetivo', meta: '2045', at: 19 },
    { label: 'Se agota a los', value: '96 años', tone: 'problem', status: 'Antes de los 100', meta: '2074', at: 48 },
    { label: 'Patrimonio a los 100 años', value: '-279.820 €', tone: 'problem', status: 'Déficit', meta: '2078', at: 52 },
  ];
}
