import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  ChartBarComponent,
  DataSectionComponent,
  DataSectionDetailComponent,
  FigureStripComponent,
  IconButtonComponent,
  IconComponent,
  RankedBarsComponent,
  SegmentedControlComponent,
  SelectComponent,
  TableComponent,
} from '@coherence/ui';
import type { BarDatum, DataSectionLegendItem, FigureStripItem, RankedBarsItem, TableColumn } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

// Primitive column: light values; where a role flips in dark the dark primitive follows.
const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Surface', token: '--surface-default', semantic: '--surface-default', primitive: '--color-afi-white-0 (light) · --color-afi-control-900 (dark)' },
      { property: 'Frame and row hairlines', token: '--border-subtle', semantic: '--border-subtle', primitive: '--color-afi-control-200 (light) · --color-afi-control-800 (dark)' },
      { property: 'Title', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black (light) · --color-afi-control-50 (dark)' },
      { property: 'Answer, legend, compact title', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-white-900 (light) · --color-afi-control-50 (dark)' },
      { property: 'Context, footer', token: '--foreground-tertiary-default', semantic: '--foreground-tertiary-default', primitive: '--color-afi-control-700 (light) · --color-afi-control-400 (dark)' },
      { property: 'Fill swatch', token: '--chart-data-muted', semantic: '--chart-data-muted', primitive: '--color-afi-control-200 (light) · --color-afi-control-500 (dark)' },
      { property: 'Line swatch', token: '--chart-data-primary', semantic: '--chart-data-primary', primitive: '--color-data-viz-series-1 (light) · --color-afi-azul-profundo-400 (dark)' },
      { property: 'Reference swatch', token: '--chart-reference-neutral', semantic: '--chart-reference-neutral', primitive: '--color-data-viz-neutral-annotation-subtle (light) · --color-data-viz-neutral-annotation-inverse-subtle (dark)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Frame radius (and figures clip)', token: '--radius-section', semantic: '--radius-section', primitive: '--radius-lg' },
      { property: 'Frame hairline', token: '--border-width-hairline', semantic: '--border-width-hairline', primitive: '--dimension-0-25' },
      { property: 'Row padding (block · inline)', token: '--space-md', semantic: '--space-md · --space-lg', primitive: '--dimension-4 · --dimension-6' },
      { property: 'First row top padding', token: '--dimension-5', semantic: '--dimension-5', primitive: '--dimension-5' },
      { property: 'Gaps', token: '--space-xs', semantic: '--space-2xs · --space-xs · --space-sm · --space-md', primitive: '--dimension-1 · --dimension-2 · --dimension-3 · --dimension-4' },
      { property: 'Detail column gap', token: '--dimension-10', semantic: '--space-md (rows) · --dimension-10 (columns)', primitive: '--dimension-4 · --dimension-10' },
      { property: 'Title', token: '--type-section', semantic: '--type-section', primitive: '500 18px/28px var(--font-family-sans)' },
      { property: 'Answer', token: '--type-body-md-400', semantic: '--type-body-md-400', primitive: '400 14px/20px' },
      { property: 'Compact title, detail title', token: '--type-body-md-500', semantic: '--type-body-md-500 · --type-body-md-600', primitive: '500 · 600 14px/20px' },
      { property: 'Context, legend, footer', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '400 12px/16px' },
      { property: 'Swatches', token: '--dimension-2-5', semantic: '--dimension-2-5 (square) · --dimension-4 (line piece) · --dimension-0-5 (corner) · --dimension-1-5 (gap)', primitive: '--dimension-2-5 · --dimension-4 · --dimension-0-5 · --dimension-1-5' },
    ],
  },
];

const APPEARANCES = [
  { value: 'framed', label: 'framed' },
  { value: 'compact', label: 'compact' },
];

@Component({
  selector: 'site-data-section-page',
  standalone: true,
  imports: [
    RouterLink,
    ChartBarComponent,
    DataSectionComponent,
    DataSectionDetailComponent,
    FigureStripComponent,
    IconButtonComponent,
    IconComponent,
    RankedBarsComponent,
    SegmentedControlComponent,
    SelectComponent,
    TableComponent,
    DocPageShellComponent,
    DocTokensComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './data-section.page.html',
  styleUrl: './data-section.page.scss',
})
export class DataSectionPage {
  readonly tokenCategories = TOKEN_CATEGORIES;
  readonly appearanceOptions = APPEARANCES;
  readonly appearance = signal<'framed' | 'compact'>('framed');
  readonly view = signal<string | null>('chart');
  readonly scenario = signal<string | number | null>('medio');
  readonly pinned = signal<number | string | null>(19);

  readonly scenarioOptions = [
    { value: 'optimista', label: 'Optimista' },
    { value: 'medio', label: 'Medio' },
    { value: 'pesimista', label: 'Pesimista' },
  ];

  readonly legend: DataSectionLegendItem[] = [
    { label: 'Patrimonio' },
    { label: 'Año seleccionado', color: 'var(--chart-data-primary)' },
    { label: 'Déficit', color: 'var(--chart-value-negative)' },
    { label: 'Objetivo', kind: 'reference' },
  ];

  readonly figures: FigureStripItem[] = [
    { label: 'Patrimonio a la jubilación · 67 años', value: '1.388.620 €', tone: 'ok', status: 'Supera el objetivo', meta: '2045', at: 19 },
    { label: 'Se agota a los', value: '96 años', tone: 'problem', status: 'Antes de los 100', meta: '2074', at: 48 },
    { label: 'Patrimonio a los 100 años', value: '-279.820 €', tone: 'problem', status: 'Déficit', meta: '2078', at: 52 },
  ];

  readonly bars: BarDatum[] = [
    { key: '2040', value: 820000 },
    { key: '2045', value: 1388620 },
    { key: '2050', value: 1210000 },
    { key: '2060', value: 760000 },
    { key: '2070', value: 210000 },
    { key: '2078', value: 60000 },
  ];

  readonly columns: TableColumn[] = [
    { key: 'year', label: 'Año' },
    { key: 'wealth', label: 'Patrimonio', align: 'end' },
  ];

  readonly rows = this.bars.map((b) => ({ id: b.key, year: b.key, wealth: `${b.value.toLocaleString('es-ES')} €` }));

  readonly composition: RankedBarsItem[] = [
    { label: 'Inmuebles', value: 638000 },
    { label: 'Fondos de inversión', value: 402000 },
    { label: 'Plan de pensiones', value: 236000 },
    { label: 'Liquidez', value: 111000 },
  ];

  readonly lineLegend: DataSectionLegendItem[] = [
    { label: 'Medio', kind: 'line', stroke: 'solid', color: 'var(--chart-data-primary)', width: 2, shape: 'circle' },
    { label: 'Pesimista', kind: 'line', color: 'var(--chart-data-comparison)', stroke: 'dashed', shape: 'triangle' },
    { label: 'Optimista', kind: 'line', color: 'var(--chart-data-comparison)', stroke: 'dotted', shape: 'square' },
    { label: 'Objetivo', kind: 'reference' },
  ];
}
