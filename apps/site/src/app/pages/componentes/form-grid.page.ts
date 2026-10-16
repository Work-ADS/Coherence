import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  FormGridComponent,
  FormGridItemComponent,
  IconButtonComponent,
  InputComponent,
  SegmentedControlComponent,
  SelectComponent,
  SwitchComponent,
  ValueFieldComponent,
} from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Footer divider', token: '--border-subtle', semantic: '--border-subtle', primitive: '--color-afi-control-200 (AFI light) · --color-afi-control-800 (dark)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Gap between fields', token: '--space-lg', semantic: '--space-lg', primitive: '--dimension-6 (24px)' },
      { property: 'Footer margin and padding', token: '--space-md', semantic: '--space-md', primitive: '--dimension-4 (16px)' },
      { property: 'Footer divider width', token: '--border-width-hairline', semantic: '--border-width-hairline', primitive: '--dimension-0-25 (1px)' },
      { property: 'Trailing column', token: '--control-h-md', semantic: '--control-h-md', primitive: '--dimension-8 (32px, from lg) · --dimension-11 (44px, below lg)' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto stack' },
      { property: 'Demo frame padding', token: '--space-xl', semantic: '--space-xl', primitive: '--dimension-8 (32px)' },
      { property: 'Demo caption', token: '--type-body-sm-600', semantic: '--type-body-sm-600', primitive: '12px / 16px / 600' },
      { property: 'Demo footer note', token: '--type-body-md-500', semantic: '--type-body-md-500', primitive: '14px / 20px / 500' },
      { property: 'Demo frame widths (demo only)', token: '--dimension-180', semantic: '--dimension-180 · --dimension-120 · --dimension-80', primitive: '720px · 480px · 320px' },
    ],
  },
  {
    value: 'color',
    label: 'Demo colour',
    rows: [
      { property: 'Demo caption', token: '--foreground-tertiary-default', semantic: '--foreground-tertiary-default', primitive: '--color-afi-control-700 (light) · --color-afi-control-400 (dark)' },
      { property: 'Demo footer note', token: '--foreground-primary-default', semantic: '--foreground-primary-default', primitive: '--color-base-black (light) · --color-afi-control-50 (dark)' },
    ],
  },
];

const COLUMN_OPTIONS = [
  { value: '3', label: '3 columnas' },
  { value: '2', label: '2 columnas' },
];

const WIDTH_OPTIONS = [
  { value: 'wide', label: 'Ancho' },
  { value: 'medium', label: 'Medio' },
  { value: 'narrow', label: 'Estrecho' },
];

const ESTADOS = [
  { value: 'soltero', label: 'Soltero/a' },
  { value: 'casado', label: 'Casado/a' },
];

const TITULARES = [
  { value: 'mg', label: 'Manuel González' },
  { value: 'ar', label: 'Ana Ruiz' },
];

@Component({
  selector: 'site-form-grid-page',
  standalone: true,
  imports: [
    RouterLink,
    FormGridComponent,
    FormGridItemComponent,
    IconButtonComponent,
    InputComponent,
    SegmentedControlComponent,
    SelectComponent,
    SwitchComponent,
    ValueFieldComponent,
    DocPageShellComponent,
    DocTokensComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './form-grid.page.html',
  styleUrl: './form-grid.page.scss',
})
export class FormGridPage {
  readonly columnOptions = COLUMN_OPTIONS;
  readonly widthOptions = WIDTH_OPTIONS;
  readonly estados = ESTADOS;
  readonly titulares = TITULARES;
  readonly tokenCategories = TOKEN_CATEGORIES;

  readonly columnsKey = signal('3');
  readonly widthKey = signal('wide');
  readonly columns = computed<2 | 3>(() => (this.columnsKey() === '2' ? 2 : 3));
  readonly frameClass = computed(() => `frame frame--${this.widthKey()}`);
  readonly alquilado = signal(true);
}
