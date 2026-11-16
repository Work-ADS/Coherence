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

  readonly tabPanels = computed(() => [
    this.t().tabPanelSummary,
    this.t().tabPanelPortfolio,
    this.t().tabPanelCashFlow,
    this.t().tabPanelDocuments,
  ]);

  /** Safe accessor for the active panel's copy (dodges noUncheckedIndexedAccess). */
  readonly activeTabPanel = computed(() => this.tabPanels()[this.tabsActive()] ?? '');
}
