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

import { ButtonV2Component } from '@coherence/ui/button-v2';
import { CalendarV2Component } from '@coherence/ui/calendar-v2';
import { DateRangeV2Component } from '@coherence/ui/date-range-v2';
import type { DateRangeV2Preset, DateRangeV2Value } from '@coherence/ui/date-range-v2';
import { FileChipV2Component } from '@coherence/ui/file-chip-v2';
import type { FileChipV2Icon } from '@coherence/ui/file-chip-v2';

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
    ButtonV2Component,
    CalendarV2Component,
    DateRangeV2Component,
    FileChipV2Component,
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

  // File chips.
  private readonly initialFiles: { name: string; meta: string; icon: FileChipV2Icon }[] = [
    { name: 'Informe de rehabilitación.pdf', meta: '1,2 MB', icon: 'file-text' },
    { name: 'Fachada norte.jpg', meta: '3,4 MB', icon: 'image' },
    { name: 'Presupuesto.xlsx', meta: '86 KB', icon: 'file' },
  ];
  readonly files = signal(this.initialFiles);

  removeFile(name: string): void {
    this.files.update((list) => list.filter((file) => file.name !== name));
  }

  resetFiles(): void {
    this.files.set(this.initialFiles);
  }

  // Calendar and date range — a fixed "today" keeps the samples the same on every visit.
  readonly calToday = new Date(2026, 10, 16);
  readonly calMonth = new Date(2026, 10, 1);
  readonly calMin = new Date(2026, 10, 5);
  readonly calMax = new Date(2026, 10, 25);
  readonly calSingle = signal<Date | null>(new Date(2026, 10, 16));
  readonly calLimited = signal<Date | null>(null);
  readonly calMonthSeen = signal<Date | null>(this.calMonth);
  readonly rangeStart = signal<Date | null>(new Date(2026, 10, 4));
  readonly rangeEnd = signal<Date | null>(new Date(2026, 10, 12));

  /** A pick starts a range, or ends it; a day before the start restarts it. */
  pickRange(day: Date): void {
    const start = this.rangeStart();
    if (!start || this.rangeEnd() || day < start) {
      this.rangeStart.set(day);
      this.rangeEnd.set(null);
    } else {
      this.rangeEnd.set(day);
    }
  }

  formatDay(day: Date | null): string {
    return day ? day.toLocaleDateString('es-ES') : '—';
  }

  formatRange(value: DateRangeV2Value): string {
    return `${this.formatDay(value.start)} → ${this.formatDay(value.end)}`;
  }

  readonly rangeEchoEmpty = signal('—');
  readonly rangeEchoFilled = signal('—');
  readonly filledStart = new Date(2026, 10, 2);
  readonly filledEnd = new Date(2026, 10, 16);
  readonly limitMin = new Date(2026, 0, 1);
  readonly limitMax = new Date(2026, 11, 31);

  readonly customPresets: DateRangeV2Preset[] = [
    { label: 'Próximos 7 días', range: () => [new Date(2026, 10, 16), new Date(2026, 10, 23)] },
    { label: 'Puente de diciembre', range: () => [new Date(2026, 11, 5), new Date(2026, 11, 8)] },
  ];
}
