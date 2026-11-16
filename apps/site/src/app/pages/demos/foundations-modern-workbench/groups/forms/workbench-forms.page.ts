import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  CheckboxV2Component,
  ChoiceCardComponent,
  ChoiceCardGroupComponent,
  CustomMeasureFormComponent,
  InputV2Component,
  PropertyModelComponent,
  RadioGroupV2Component,
  RadioV2Component,
  SegmentedControlV2Component,
  SelectAllBarComponent,
  SelectV2Component,
  SliderV2Component,
  TagV2Component,
  ToggleV2Component,
} from '@coherence/ui';
import type {
  ChoiceCardOption,
  InputV2Size,
  SegmentedControlV2Option,
  SelectV2Option,
  SelectV2Size,
} from '@coherence/ui';

import { NumberStepperV2Component } from '@coherence/ui/number-stepper-v2';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { FORMS_COPY } from './workbench-forms.copy';

/**
 * Workbench — Forms.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/forms/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-forms-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NumberStepperV2Component,
    WorkbenchComponentFrameComponent,
    CheckboxV2Component,
    ChoiceCardComponent,
    ChoiceCardGroupComponent,
    CustomMeasureFormComponent,
    InputV2Component,
    PropertyModelComponent,
    RadioGroupV2Component,
    RadioV2Component,
    SegmentedControlV2Component,
    SelectAllBarComponent,
    SelectV2Component,
    SliderV2Component,
    TagV2Component,
    ToggleV2Component,
  ],
  templateUrl: './workbench-forms.page.html',
  styleUrls: ['./workbench-forms.page.scss'],
})
export class WorkbenchFormsPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => FORMS_COPY[this.language.lang()]);

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  readonly inputSizes: InputV2Size[] = ['sm', 'md', 'lg'];

  readonly selectSizes: SelectV2Size[] = ['sm', 'md', 'lg'];

  readonly selectOptions = computed<SelectV2Option[]>(() => [
    { value: 'sl', label: this.t().companySl },
    { value: 'sa', label: this.t().companySa },
    { value: 'slu', label: this.t().companySlu },
    { value: 'coop', label: this.t().companyCoop },
    { value: 'civil', label: this.t().companyCivil },
    { value: 'com', label: this.t().companyCb, disabled: true },
  ]);

  // Spanish provinces — a data fixture, not copy. Untranslated on purpose: a
  // real province list IS the specimen (see the copy file's header).
  readonly provinceOptions: SelectV2Option[] = [
    'Álava',
    'Albacete',
    'Alicante',
    'Almería',
    'Asturias',
    'Ávila',
    'Badajoz',
    'Barcelona',
    'Burgos',
    'Cáceres',
    'Cádiz',
    'Cantabria',
  ].map((name) => ({ value: name.toLowerCase(), label: name }));

  // Segmented control — one selection is always active; count comes from the array.
  readonly segmentedPeriodo = computed<SegmentedControlV2Option[]>(() => [
    { value: 'mensual', label: this.t().monthly },
    { value: 'anual', label: this.t().annual },
  ]);

  readonly segmentedVista = computed<SegmentedControlV2Option[]>(() => [
    { value: 'resumen', label: this.t().summary },
    { value: 'actividad', label: this.t().activity },
    { value: 'ajustes', label: this.t().settings },
  ]);

  readonly segmentedEstado = computed<SegmentedControlV2Option[]>(() => [
    { value: 'todos', label: this.t().all },
    { value: 'activos', label: this.t().active },
    { value: 'pendientes', label: this.t().pending },
    { value: 'archivados', label: this.t().archived },
  ]);

  readonly segmentedFrecuencia = computed<SegmentedControlV2Option[]>(() => [
    { value: 'diario', label: this.t().daily },
    { value: 'semanal', label: this.t().weekly, disabled: true },
    { value: 'mensual', label: this.t().monthly },
  ]);

  readonly segPeriodo = signal('mensual');

  readonly segVista = signal('resumen');

  readonly segEstado = signal('activos');

  readonly segFrecuencia = signal('diario');

  readonly sliderValue = signal<number | null>(20);

  readonly sliderEmpty = signal<number | null>(null);

  readonly stuck = signal(false);

  readonly choiceOptions: ChoiceCardOption[] = [
    { value: 'edificio', title: 'Edificio completo', help: 'Comunidad de propietarios' },
    { value: 'vivienda', title: 'Vivienda', help: 'Un solo propietario' },
    { value: 'local', title: 'Local comercial', help: 'Próximamente', disabled: true },
  ];

  readonly choiceValue = signal<string | null>('vivienda');

  readonly choiceSingle = signal(false);

  readonly lastMeasure = signal('—');

  onMeasureAction(name: string): void {
    this.lastMeasure.set(name);
  }

  // Number stepper — each sample holds its own value so the buttons really count.
  readonly stepperTerm = signal<number | null>(15);
  readonly stepperSurface = signal<number | null>(120);
  readonly stepperDwellings = signal<number | null>(4);
  readonly stepperEmpty = signal<number | null>(null);
}
