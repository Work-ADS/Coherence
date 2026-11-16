import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  ButtonV2Component,
  CardV2Component,
  ChoiceCardComponent,
  ComparisonCardComponent,
  FinancingBentoComponent,
  LandingHeroComponent,
  MeasureRowComponent,
  PreviewLayoutComponent,
  PreviewPanelComponent,
  PropertyModelComponent,
  ProviderCardComponent,
  ResultsRowComponent,
  ResumenHeroComponent,
  TagV2Component,
} from '@coherence/ui';
import type {
  ComparisonMeterV2Row,
  FinancingFeature,
  FinancingTile,
  LandingHeroStep,
} from '@coherence/ui';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { PATTERNS_COPY } from './workbench-patterns.copy';

/**
 * Workbench — Patterns.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/patterns/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-patterns-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WorkbenchComponentFrameComponent,
    ButtonV2Component,
    CardV2Component,
    ChoiceCardComponent,
    ComparisonCardComponent,
    FinancingBentoComponent,
    LandingHeroComponent,
    MeasureRowComponent,
    PreviewLayoutComponent,
    PreviewPanelComponent,
    PropertyModelComponent,
    ProviderCardComponent,
    ResultsRowComponent,
    ResumenHeroComponent,
    TagV2Component,
  ],
  templateUrl: './workbench-patterns.page.html',
  styleUrls: ['./workbench-patterns.page.scss'],
})
export class WorkbenchPatternsPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => PATTERNS_COPY[this.language.lang()]);

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  readonly meterBefore: ComparisonMeterV2Row = { label: 'Antes', value: '186', unit: 'kWh/m²', amount: 186 };

  readonly meterAfter: ComparisonMeterV2Row = { label: 'Después', value: '74', unit: 'kWh/m²', amount: 74 };

  readonly measureSelected = signal(true);

  readonly measureDetails = signal(false);

  readonly lastMeasure = signal('—');

  readonly financingTiles: FinancingTile[] = [
    { label: 'Cuota mensual', value: '212', unit: '€/mes', span: 3, highlight: true },
    { label: 'Cuota con ahorro', value: '148', unit: '€/mes', span: 3 },
    { label: 'Comisión', value: '0,5', unit: '%', span: 2 },
    { label: 'TIN', value: '3,9', unit: '%', span: 2 },
    { label: 'TAE', value: '4,2', unit: '%', span: 2 },
  ];

  readonly financingFeature: FinancingFeature = {
    overline: 'El ahorro paga',
    percent: 68,
    label: 'El ahorro cubre el 68 % de la cuota',
    text: 'El ahorro energético cubre <b>el 68 %</b> de la cuota mensual.',
    chip: 'Ahorro de 64 € al mes',
  };

  readonly heroSteps: LandingHeroStep[] = [
    { title: 'Describa su edificio', description: 'Tres datos y su dirección.' },
    { title: 'Elija las mejoras', description: 'Con el ahorro de cada una.' },
    { title: 'Reciba su informe', description: 'Con presupuesto y financiación.' },
  ];

  readonly providerLines = ['Instalación en 6 semanas', 'Garantía de 10 años', 'Subvención incluida en el precio'];

  onMeasureAction(name: string): void {
    this.lastMeasure.set(name);
  }
}
