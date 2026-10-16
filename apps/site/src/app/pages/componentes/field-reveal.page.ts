import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FieldRevealComponent, InputComponent, SegmentedControlComponent, SelectComponent, SwitchComponent } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Guide line', token: '--border-default', semantic: '--border-default', primitive: '--color-afi-control-300 (light) · --color-afi-control-700 (dark)' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Guide stroke', token: '--border-width-hairline', semantic: '--border-width-hairline', primitive: '--dimension-0-25 (1px)' },
      { property: 'Guide inset (default)', token: '--space-sm', semantic: '--border-width-hairline · --space-sm', primitive: '1px · 12px' },
      { property: 'Control to guide', token: '--space-xs', semantic: '--space-xs', primitive: '--dimension-2 (8px)' },
      { property: 'Guide to fields, field to field', token: '--space-md', semantic: '--space-md', primitive: '--dimension-4 (16px)' },
      { property: 'Slide distance on open', token: '--space-2xs', semantic: '--space-2xs', primitive: '--dimension-1 (4px)' },
      { property: 'Font family', token: '--font-family-sans', semantic: '--font-family-sans', primitive: 'Roboto' },
      { property: 'Switch track centre', token: '--dimension-5', semantic: '--dimension-5 (md) · --dimension-4 (sm)', primitive: '20px · 16px' },
    ],
  },
  {
    value: 'motion',
    label: 'Motion',
    rows: [
      { property: 'Open (fade and slide)', token: '--duration-base', semantic: '--duration-base', primitive: '200ms' },
      { property: 'Easing', token: '--easing-enter', semantic: '--easing-enter', primitive: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    ],
  },
];

const ACTIVIDADES = [
  { value: 'ajena', label: 'Cuenta ajena' },
  { value: 'propia', label: 'Cuenta propia' },
  { value: 'funcionario', label: 'Funcionario' },
  { value: 'ninguna', label: 'Sin actividad' },
];

const PREVISION = [
  { value: 'ninguna', label: 'Ninguna' },
  { value: 'empresa', label: 'Plan de empresa' },
];

const APORTACION = [
  { value: 'empresa', label: 'Solo la empresa' },
  { value: 'ambos', label: 'Empresa y empleado' },
];

@Component({
  selector: 'site-field-reveal-page',
  standalone: true,
  imports: [RouterLink, FieldRevealComponent, InputComponent, SegmentedControlComponent, SelectComponent, SwitchComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './field-reveal.page.html',
  styleUrl: './field-reveal.page.scss',
})
export class FieldRevealPage {
  readonly actividades = ACTIVIDADES;
  readonly prevision = PREVISION;
  readonly aportacion = APORTACION;
  readonly tokenCategories = TOKEN_CATEGORIES;

  readonly actividad = signal<string | number | null>('ajena');
  readonly previsionValue = signal('empresa');
  readonly financiacion = signal(true);
  readonly seguro = signal(true);

  readonly showActividad = computed(() => this.actividad() !== 'ninguna');
  readonly showAportacion = computed(() => this.previsionValue() === 'empresa');
}
