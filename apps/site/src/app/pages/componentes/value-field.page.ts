import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { InputComponent, SegmentedControlComponent, SelectComponent, ValueFieldComponent } from '@coherence/ui';
import type { ValueFieldLayout } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Label', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-white-900 (light) · --color-afi-control-50 (dark)' },
      { property: 'Value', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black (light) · --color-afi-control-50 (dark)' },
      { property: 'Hint', token: '--foreground-tertiary-default', semantic: '--foreground-tertiary-default', primitive: '--color-afi-control-700 (light) · --color-afi-control-400 (dark)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Value row height', token: '--control-h-md', semantic: '--control-h-md', primitive: '--dimension-8 (32px, lg+) · --dimension-11 (44px, below lg)' },
      { property: 'Label to value gap', token: '--space-2xs', semantic: '--space-2xs', primitive: '--dimension-1 (4px)' },
      { property: 'Inline gap', token: '--space-xs', semantic: '--space-xs', primitive: '--dimension-2 (8px)' },
      { property: 'Label', token: '--type-body-md-400', semantic: '--type-body-md-400', primitive: '14px / 20px / 400' },
      { property: 'Value', token: '--type-body-md-600', semantic: '--type-body-md-600', primitive: '14px / 20px / 600' },
      { property: 'Hint', token: '--type-body-sm-400', semantic: '--type-body-sm-400', primitive: '12px / 16px / 400' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto' },
    ],
  },
];

const LAYOUT_OPTIONS = [
  { value: 'stacked', label: 'stacked' },
  { value: 'inline', label: 'inline' },
];

const TITULARES = [
  { value: 'mg', label: 'Manuel González' },
  { value: 'ar', label: 'Ana Ruiz' },
];

@Component({
  selector: 'site-value-field-page',
  standalone: true,
  imports: [RouterLink, ValueFieldComponent, InputComponent, SelectComponent, SegmentedControlComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './value-field.page.html',
  styleUrl: './value-field.page.scss',
})
export class ValueFieldPage {
  readonly layout = signal<ValueFieldLayout>('stacked');
  readonly layoutOptions = LAYOUT_OPTIONS;
  readonly titulares = TITULARES;
  readonly tokenCategories = TOKEN_CATEGORIES;
}
