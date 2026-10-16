import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MeterComponent, SegmentedControlComponent } from '@coherence/ui';
import type { MeterTone } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Track', token: '--control-track-background', semantic: '--control-track-background', primitive: '--color-afi-control-200' },
      { property: 'Fill neutral', token: '--meter-fill-neutral', semantic: '--chart-neutral-label', primitive: '--color-data-viz-neutral-label' },
      { property: 'Fill positive', token: '--meter-fill-positive', semantic: '--chart-value-positive-ink (light) · --chart-value-positive (dark)', primitive: '--color-data-viz-positive-strong' },
      { property: 'Fill caution', token: '--meter-fill-caution', semantic: '--chart-value-caution-ink (light) · --chart-value-caution (dark)', primitive: '--color-warning-700' },
      { property: 'Fill negative', token: '--meter-fill-negative', semantic: '--chart-value-negative-ink (light) · --chart-value-negative (dark)', primitive: '--color-data-viz-negative-ink' },
      { property: 'Fill data', token: '--meter-fill-data', semantic: '--chart-data-primary', primitive: '--color-afi-azul-profundo-500' },
      { property: 'Fill muted', token: '--meter-fill-muted', semantic: '--meter-fill-muted', primitive: '--color-afi-control-500' },
      { property: 'Reference line', token: '--chart-annotation-ink', semantic: '--chart-annotation-ink', primitive: '--color-data-viz-neutral-annotation' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Track height', token: '--meter-track-height', semantic: '--meter-track-height', primitive: '8px' },
      { property: 'Label', token: '--type-body-md-400', semantic: '--type-body-md-400', primitive: '14px / 20px / 400' },
      { property: 'Figure', token: '--type-body-md-600', semantic: '--type-body-md-600', primitive: '14px / 20px / 600' },
      { property: 'Meta and delta', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '12px / 16px / 400' },
    ],
  },
  {
    value: 'motion',
    label: 'Motion',
    rows: [
      { property: 'Fill width', token: '--duration-base', semantic: '--duration-base', primitive: '200ms' },
      { property: 'Easing', token: '--easing-standard', semantic: '--easing-standard', primitive: 'cubic-bezier' },
    ],
  },
];

const TONE_OPTIONS = [
  { value: 'neutral', label: 'neutral' },
  { value: 'positive', label: 'positive' },
  { value: 'caution', label: 'caution' },
  { value: 'negative', label: 'negative' },
  { value: 'data', label: 'data' },
  { value: 'muted', label: 'muted' },
];

const VALUE_OPTIONS = [
  { value: '0', label: '0 %' },
  { value: '45', label: '45 %' },
  { value: '82', label: '82 %' },
  { value: '120', label: '120 %' },
];

@Component({
  selector: 'site-meter-page',
  standalone: true,
  imports: [RouterLink, MeterComponent, SegmentedControlComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './meter.page.html',
  styleUrl: './meter.page.scss',
})
export class MeterPage {
  readonly tone = signal<MeterTone>('positive');
  readonly valueKey = signal('82');
  readonly toneOptions = TONE_OPTIONS;
  readonly valueOptions = VALUE_OPTIONS;
  readonly tokenCategories = TOKEN_CATEGORIES;

  protected num(key: string): number {
    return Number(key);
  }

  // Scenario comparison: shared scale, the same reference on every row.
  readonly reference = 84000;
  readonly scenarioMax = 120000;
  readonly scenarios = [
    { name: 'Optimista', value: 79800, figure: '79.800 €', delta: '−4.200 €', meta: 'Por debajo del ingreso anual medio actual' },
    { name: 'Medio', value: 96300, figure: '96.300 €', delta: '+12.300 €', meta: 'Por encima del ingreso anual medio actual' },
    { name: 'Pesimista', value: 112700, figure: '112.700 €', delta: '+28.700 €', meta: 'Por encima del ingreso anual medio actual' },
  ];
}
