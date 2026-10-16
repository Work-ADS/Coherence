import { ChangeDetectionStrategy, Component, TemplateRef, computed, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MeterComponent, SparklineComponent, SummaryPanelComponent } from '@coherence/ui';
import type { SummaryPanelItem } from '@coherence/ui';

import { DocPageShellComponent } from '../../components/doc-page-shell';
import { DocTokensComponent, type DocTokenCategory } from '../../components/doc-tokens';

const TOKEN_CATEGORIES: DocTokenCategory[] = [
  {
    value: 'visual',
    label: 'Visual',
    rows: [
      { property: 'Surface', token: '--surface-subtle', semantic: '--surface-subtle', primitive: '--color-afi-control-50' },
      { property: 'Label', token: '--summary-label-foreground', semantic: '--summary-label-foreground', primitive: '--color-afi-control-500' },
      { property: 'Figure and pill text', token: '--foreground-brand-default', semantic: '--foreground-brand-default', primitive: '--color-afi-azul-profundo-500' },
      { property: 'Pill background', token: '--summary-pill-background', semantic: '--summary-pill-background', primitive: '--color-afi-azul-50' },
      { property: 'Meta line', token: '--foreground-secondary-default', semantic: '--foreground-secondary-default', primitive: '--color-afi-control-700' },
      { property: 'Footer hairline', token: '--border-subtle', semantic: '--border-subtle', primitive: '--color-afi-control-200' },
    ],
  },
  {
    value: 'sizing',
    label: 'Sizing',
    rows: [
      { property: 'Label', token: '--summary-label-size', semantic: '--summary-label-size', primitive: '13px' },
      { property: 'Figure', token: '--summary-figure-size', semantic: '--summary-figure-size', primitive: '30px' },
      { property: 'Column minimum', token: '--summary-item-min', semantic: '--summary-item-min', primitive: '200px' },
      { property: 'Radius', token: '--radius-card', semantic: '--radius-card', primitive: '--radius-md' },
    ],
  },
];

@Component({
  selector: 'site-summary-panel-page',
  standalone: true,
  imports: [RouterLink, SummaryPanelComponent, MeterComponent, SparklineComponent, DocPageShellComponent, DocTokensComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './summary-panel.page.html',
  styleUrl: './summary-panel.page.scss',
})
export class SummaryPanelPage {
  readonly tokenCategories = TOKEN_CATEGORIES;

  private readonly meterTpl = viewChild.required<TemplateRef<unknown>>('meterTpl');
  private readonly sparkTpl = viewChild.required<TemplateRef<unknown>>('sparkTpl');

  readonly trend = [210, 260, 330, 410, 520, 640, 790, 960, 1120, 1260, 1390];

  readonly basic: SummaryPanelItem[] = [
    { label: 'Tipo de jubilación', value: 'Ordinaria', kind: 'pill' },
    { label: 'Pensión bruta anual esperada', value: '24.120 €' },
    { label: 'Pensión bruta mensual (14 pagas)', value: '1.723 €' },
  ];

  readonly withEvidence = computed<SummaryPanelItem[]>(() => [
      { label: 'Pensión bruta anual esperada', value: '24.120 €', meta: '72 % de su salario actual', visual: this.meterTpl() },
      { label: 'Pensión bruta mensual (14 pagas)', value: '1.723 €', tone: 'problem', status: 'Déficit', meta: '−410 € frente al objetivo' },
      { label: 'Patrimonio previsto', value: '1,39 M €', tone: 'ok', status: 'Cubre el objetivo', meta: 'A los 67 años', visual: this.sparkTpl() },
  ]);
}
