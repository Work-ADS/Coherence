import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RankedBarsComponent, SegmentedControlComponent } from '@coherence/ui';
import type { RankedBarsItem } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Track', token: '--control-track-background', semantic: '--control-track-background', primitive: '--color-afi-control-200' },
      { property: 'First (largest) bar', token: '--chart-data-primary', semantic: '--chart-data-primary', primitive: '--color-afi-azul-profundo-500' },
      { property: 'Other bars', token: '--meter-fill-muted', semantic: '--meter-fill-muted', primitive: '--color-afi-control-500' },
      { property: 'Shortfall bar', token: '--chart-value-negative', semantic: '--chart-value-negative', primitive: '--color-data-viz-negative-default' },
      { property: 'Shortfall value', token: '--chart-value-negative-label', semantic: '--chart-value-negative-label', primitive: '--color-data-viz-negative-ink' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Track height', token: '--meter-track-height', semantic: '--meter-track-height', primitive: '8px' },
      { property: 'Row gap', token: '--space-xs', semantic: '--space-xs', primitive: '8px' },
      { property: 'Label', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '12px / 16px / 400' },
      { property: 'Value', token: '--type-body-sm-600', semantic: '--type-body-sm-600', primitive: '12px / 16px / 600' },
    ],
  },
];

const SORT_OPTIONS = [
  { value: 'sorted', label: 'Ordenado' },
  { value: 'given', label: 'Orden dado' },
];

const FOCUS_OPTIONS = [
  { value: 'on', label: 'Destacar la primera' },
  { value: 'off', label: 'Sin destacar' },
];

@Component({
  selector: 'site-ranked-bars-page',
  standalone: true,
  imports: [RouterLink, RankedBarsComponent, SegmentedControlComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ranked-bars.page.html',
  styleUrl: './ranked-bars.page.scss',
})
export class RankedBarsPage {
  readonly sortMode = signal('sorted');
  readonly focusMode = signal('on');
  readonly sortOptions = SORT_OPTIONS;
  readonly focusOptions = FOCUS_OPTIONS;
  readonly tokenCategories = TOKEN_CATEGORIES;

  readonly composition: RankedBarsItem[] = [
    { label: 'Fondos de inversión', value: 402000 },
    { label: 'Inmuebles', value: 638000 },
    { label: 'Liquidez', value: 111000 },
    { label: 'Plan de pensiones', value: 236000 },
  ];

  readonly withShortfall: RankedBarsItem[] = [
    { label: 'Patrimonio a la jubilación', value: 1388620 },
    { label: 'Objetivo', value: 1200000 },
    { label: 'Patrimonio a los 100 años', value: -279820 },
  ];
}
