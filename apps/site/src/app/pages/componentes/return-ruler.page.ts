import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ReturnRulerComponent, SegmentedControlComponent } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Bands 1 to 4', token: '--chart-scale-1', semantic: '--chart-scale-1 · -2 · -3 · -4', primitive: '--color-data-viz-scale-1 … 4 (dark: …-dark); chip 1 ring uses --chart-scale-2' },
      { property: 'Band chip text', token: '--chart-scale-1-ink', semantic: '--chart-scale-1-ink … -4-ink', primitive: '--color-data-viz-scale-ink-on-light · -on-dark' },
      { property: 'Marks', token: '--chart-data-primary', semantic: '--chart-data-primary', primitive: '--color-data-viz-series-1' },
      { property: 'Mark outline and seams', token: '--surface-default', semantic: '--surface-default', primitive: '--color-afi-white-0 (light) · --color-afi-control-900 (dark)' },
      { property: 'Needed band outline', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black' },
      { property: 'Ticks', token: '--chart-neutral-axis', semantic: '--chart-neutral-axis', primitive: '--color-data-viz-neutral-axis' },
      { property: 'Range bracket', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-white-900' },
      { property: 'Labels', token: '--foreground-tertiary-default', semantic: '--foreground-tertiary-default · --foreground-secondary-default', primitive: '--color-afi-control-700 · --color-afi-white-900' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Band strip', token: '--dimension-3', semantic: '--dimension-3', primitive: '12px' },
      { property: 'Marks', token: '--dimension-0-5', semantic: '--dimension-0-5 · --dimension-1', primitive: '2px wide · 4px beyond the band' },
      { property: 'Labels', token: '--type-body-sm-400', semantic: '--type-body-sm-400 · --type-body-sm-600', primitive: '12px / 400 · 600' },
      { property: 'Compact figure', token: '--type-subtitle', semantic: '--type-subtitle', primitive: 'responsive' },
      { property: 'Seams, ticks, chip ring, mark outline', token: '--dimension-0-25', semantic: '--dimension-0-25', primitive: '1px' },
      { property: 'Dash length, slim band inset', token: '--dimension-0-75', semantic: '--dimension-0-75', primitive: '3px' },
      { property: 'Swatch gap, range bracket height', token: '--dimension-1-5', semantic: '--dimension-1-5', primitive: '6px' },
      { property: 'Rows', token: '--dimension-4-5', semantic: '--dimension-4-5 (mark labels) · --dimension-5-5 (ticks) · --dimension-2 (range row)', primitive: '18px · 22px · 8px' },
      { property: 'Compact chip', token: '--dimension-5', semantic: '--dimension-5 · --radius-full · --space-xs', primitive: '20px high · pill · 8px padding' },
      { property: 'Gaps', token: '--space-sm', semantic: '--space-2xs · --space-xs · --space-sm · --space-md', primitive: '4px · 8px · 12px · 16px' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto' },
      { property: 'Band corner', token: '--radius-sm', semantic: '--radius-sm', primitive: '4px' },
    ],
  },
];

const VARIANTS = [
  { value: 'full', label: 'full' },
  { value: 'compact', label: 'compact' },
];

const RANGE = [
  { value: 'off', label: 'Sin rango' },
  { value: 'on', label: 'Con rango' },
];

const REQUIRED = [
  { value: '1.2', label: '1,2 %' },
  { value: '4.6', label: '4,6 %' },
  { value: '7', label: '7,0 %' },
  { value: '9.5', label: '9,5 %' },
];

@Component({
  selector: 'site-return-ruler-page',
  standalone: true,
  imports: [RouterLink, ReturnRulerComponent, SegmentedControlComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './return-ruler.page.html',
  styleUrl: './return-ruler.page.scss',
})
export class ReturnRulerPage {
  readonly variant = signal<'full' | 'compact'>('full');
  readonly rangeMode = signal('off');
  readonly requiredKey = signal('4.6');
  readonly variantOptions = VARIANTS;
  readonly rangeOptions = RANGE;
  readonly requiredOptions = REQUIRED;
  readonly tokenCategories = TOKEN_CATEGORIES;

  protected num(key: string): number {
    return Number(key);
  }
}
