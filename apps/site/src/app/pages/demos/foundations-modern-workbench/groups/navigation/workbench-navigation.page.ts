import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  LogoComponent,
  MenuDividerV2Component,
  MenuItemV2Component,
  MenuV2Component,
  NavItemV2Component,
  NavSectionV2Component,
  NavbarItemV2Component,
  ProgressSegmentsV2Component,
  SegmentedControlV2Component,
  SheetBarV2Component,
  SidebarV2Component,
  StickyBarV2Component,
  TabPanelV2Directive,
  TabV2Component,
  TabsV2Component,
  TopBarComponent,
  ButtonV2Component,
} from '@coherence/ui';
import type {
  NavbarV2Action,
  SummaryListV2Row,
} from '@coherence/ui';

import { PlannerNavbarV2Component } from '../../../shared/planner-navbar-v2.component';
import { ActionBarV2Component } from '@coherence/ui/action-bar-v2';
import { AppHeaderV2Component } from '@coherence/ui/app-header-v2';
import { CopyCodeV2Component } from '@coherence/ui/copy-code-v2';
import { ShellBarV2Component } from '@coherence/ui/shell-bar-v2';
import { StepProgressV2Component } from '@coherence/ui/step-progress-v2';
import { StepperComponent } from '@coherence/ui/stepper';
import type { StepperItem } from '@coherence/ui/stepper';
import { StepperBarV2Component } from '@coherence/ui/stepper-bar-v2';
import type { ActionBarV2Summary } from '@coherence/ui/action-bar-v2';

import { PaginationV2Component } from '@coherence/ui/pagination-v2';
import type { PaginationV2Labels } from '@coherence/ui/pagination-v2';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { NAVIGATION_COPY } from './workbench-navigation.copy';

/**
 * Workbench — Navigation.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/navigation/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-navigation-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    PaginationV2Component,
    ActionBarV2Component,
    AppHeaderV2Component,
    CopyCodeV2Component,
    ShellBarV2Component,
    StepProgressV2Component,
    StepperComponent,
    StepperBarV2Component,
    WorkbenchComponentFrameComponent,
    LogoComponent,
    MenuDividerV2Component,
    MenuItemV2Component,
    MenuV2Component,
    NavItemV2Component,
    NavSectionV2Component,
    NavbarItemV2Component,
    PlannerNavbarV2Component,
    ProgressSegmentsV2Component,
    SegmentedControlV2Component,
    ButtonV2Component,
    SheetBarV2Component,
    SidebarV2Component,
    StickyBarV2Component,
    TabPanelV2Directive,
    TabV2Component,
    TabsV2Component,
    TopBarComponent,
  ],
  templateUrl: './workbench-navigation.page.html',
  styleUrls: ['./workbench-navigation.page.scss'],
})
export class WorkbenchNavigationPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => NAVIGATION_COPY[this.language.lang()]);

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  /** Frame widths for the navbar breakpoint specimens. */
  readonly navbarBreakpoints = computed(() => [
    { label: this.t().bpWide, width: '100%' },
    { label: this.t().bpMedium, width: '52rem' },
    { label: this.t().bpNarrow, width: '30rem' },
  ]);

  /** Language options for the site-bar specimen (display-only). */
  readonly langOptions = [
    { value: 'es', label: 'ES' },
    { value: 'en', label: 'EN' },
  ];

  /** Mirrors the live site's destinations (display-only here). */
  readonly siteNavItems = computed(() => [
    { label: this.t().navDesignAtAfi, selected: true },
    { label: this.t().navLab, selected: false },
    { label: this.t().navDemos, selected: false },
  ]);

  // Sidebar workbench — collapsed state per demo frame (self-toggling).
  readonly sidebarCollapsedMain = signal(false);

  readonly sidebarCollapsedRail = signal(true);

  // Navbar workbench — echoes the last control the bar emitted, and drives the
  // off-canvas nav drawer opened by the menu toggle (left-anchored drawer-v2
  // hosting afi-sidebar-v2).
  readonly navbarLastAction = signal<NavbarV2Action | null>(null);

  readonly navDrawerOpen = signal(false);

  onNavbarAction(action: NavbarV2Action): void {
    this.navbarLastAction.set(action);
    if (action === 'menu') {
      this.navDrawerOpen.set(true);
    }
  }

  readonly stuck = signal(false);

  readonly sheetExpanded = signal(false);

  readonly summaryRows: SummaryListV2Row[] = [
    { label: 'Aislamiento de fachada', value: '8.400 €' },
    { label: 'Ventanas de doble acristalamiento', value: '5.250 €' },
    { label: 'Aerotermia', value: '11.900 €' },
    { label: 'Total de la inversión', value: '25.550 €', total: true },
  ];


  // Tabs — live active index + the panel copy each view reveals.
  readonly tabsActive = signal(0);

  // Tabs in a narrow frame: more tabs than fit, so the strip scrolls and fades.
  readonly overflowActive = signal(0);
  readonly overflowTabs = [
    'Resumen',
    'Cartera',
    'Flujo de caja',
    'Documentos',
    'Informes',
    'Fiscalidad',
    'Comparativas',
    'Escenarios',
    'Ajustes',
  ];

  readonly tabPanels = computed(() => [
    this.t().tabPanelSummary,
    this.t().tabPanelPortfolio,
    this.t().tabPanelCashFlow,
    this.t().tabPanelDocuments,
  ]);

  /** Safe accessor for the active panel's copy (dodges noUncheckedIndexedAccess). */
  readonly activeTabPanel = computed(() => this.tabPanels()[this.tabsActive()] ?? '');

  // Stepper — the advance button moves `current` up, which plays the connector fill and the number-to-check blur.
  readonly stepperSteps: StepperItem[] = [
    { label: 'Inmueble', sub: 'Dirección y tipo' },
    { label: 'Medidas', sub: 'Qué mejorar' },
    { label: 'Financiación', sub: 'Plazo y cuota' },
    { label: 'Informe', sub: 'Resultado' },
  ];
  /** The same steps without their second line, for the narrow middle slot of a header. */
  readonly stepperShort: StepperItem[] = this.stepperSteps.map(({ label }) => ({ label }));
  readonly stepperCurrent = signal(2);

  advanceStepper(): void {
    this.stepperCurrent.update((n) => Math.min(n + 1, this.stepperSteps.length));
  }

  resetStepper(): void {
    this.stepperCurrent.set(1);
  }

  // Step progress, stepper bar, action bar and app header — sticky bars shown in a tall scroll frame.
  readonly progressVisible = signal(true);
  readonly progressStep = signal(2);
  readonly barStuck = signal(true);
  readonly barCompact = signal(false);
  readonly headerStuck = signal(true);
  readonly actionEmpty = signal(false);

  advanceProgress(): void {
    this.progressStep.update((n) => (n >= 4 ? 1 : n + 1));
  }

  readonly actionSummary: ActionBarV2Summary = {
    label: 'Ahorro anual',
    value: '1.240 €',
    note: '3 medidas seleccionadas',
    emptyNote: 'Elija al menos una medida',
  };

  /** Long enough content for the frame to scroll under the bar. */
  readonly fillerLines: string[] = [
    'Aislamiento de fachada: reduce la demanda de calefacción un 28 %.',
    'Ventanas de doble acristalamiento: menos pérdidas y menos ruido.',
    'Aerotermia: sustituye la caldera de gas por una bomba de calor.',
    'Placas solares: cubren buena parte del consumo de las zonas comunes.',
    'Cubierta: aislamiento térmico con panel sándwich.',
    'Suelo radiante: mejora el confort con temperaturas de impulsión bajas.',
    'Ventilación mecánica: renueva el aire sin perder calor.',
    'Sombreamiento: toldos y lamas que reducen la demanda de refrigeración.',
    'Iluminación LED: menor consumo en portales y garajes.',
    'Ascensor eficiente: recupera energía al frenar.',
    'Monitorización: seguimiento del consumo real mes a mes.',
    'Mantenimiento: revisión anual incluida en la oferta.',
  ];

  // Pagination — each sample keeps its own page so the buttons really page.
  readonly pageFirst = signal(1);
  readonly pageMiddle = signal(3);

  /** Custom labels: only the strings that differ are passed. */
  readonly englishLabels: Partial<PaginationV2Labels> = {
    nav: 'Pagination',
    empty: 'No results',
    range: (from, to, total) => `Showing ${from}–${to} of ${total}`,
    page: (page, pages) => `Page ${page} of ${pages}`,
    prev: 'Previous',
    next: 'Next',
  };
}
