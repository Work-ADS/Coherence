import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  viewChild,
  signal,
} from '@angular/core';

import {
  AnimatedNumberV2Component,
  BadgeV2Component,
  ButtonV2Component,
  CardV2Component,
  ChartBarComponent,
  ChartDumbbellComponent,
  ChartLineComponent,
  CheckboxV2Component,
  ChipV2Component,
  ComparisonMeterV2Component,
  MeterPillV2Component,
  OfferCardV2Component,
  SearchV2Component,
  SummaryListV2Component,
  TableApronComponent,
  TableV2Component,
  TagV2Component,
} from '@coherence/ui';
import type {
  BadgeV2Tone,
  BarDatum,
  ButtonV2Variant,
  ComparisonMeterV2Row,
  DumbbellDatum,
  LineSeries,
  SearchV2Suggestion,
  SummaryListV2Row,
  TableApronSelectionAction,
  TableApronToken,
  TableV2Column,
  TableV2Density,
  TableV2RowAction,
  TableV2SortState,
} from '@coherence/ui';

import { EnergyLabelV2Component } from '@coherence/ui/energy-label-v2';
import type { EnergyLabelV2Size } from '@coherence/ui/energy-label-v2';
import { EnergyScaleV2Component } from '@coherence/ui/energy-scale-v2';
import { KpiTrendCardV2Component } from '@coherence/ui/kpi-trend-card-v2';
import type { KpiTrendCardV2Point } from '@coherence/ui/kpi-trend-card-v2';
import { MediaCardV2Component } from '@coherence/ui/media-card-v2';
import { MeterCardV2Component } from '@coherence/ui/meter-card-v2';
import { PropertyModelComponent } from '@coherence/ui/patterns';
import { TrendCardV2Component } from '@coherence/ui/trend-card-v2';

import { AvatarComponent } from '@coherence/ui/avatar';
import type { AvatarSize } from '@coherence/ui/avatar';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { DATA_DISPLAY_COPY } from './workbench-data-display.copy';

/**
 * Workbench — Data display.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/data-display/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-data-display-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AvatarComponent,
    EnergyLabelV2Component,
    EnergyScaleV2Component,
    KpiTrendCardV2Component,
    MediaCardV2Component,
    MeterCardV2Component,
    PropertyModelComponent,
    TrendCardV2Component,
    WorkbenchComponentFrameComponent,
    AnimatedNumberV2Component,
    BadgeV2Component,
    ButtonV2Component,
    CardV2Component,
    ChartBarComponent,
    ChartDumbbellComponent,
    ChartLineComponent,
    CheckboxV2Component,
    ChipV2Component,
    ComparisonMeterV2Component,
    MeterPillV2Component,
    OfferCardV2Component,
    SearchV2Component,
    SummaryListV2Component,
    TableApronComponent,
    TableV2Component,
    TagV2Component,
  ],
  templateUrl: './workbench-data-display.page.html',
  styleUrls: ['./workbench-data-display.page.scss'],
})
export class WorkbenchDataDisplayPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => DATA_DISPLAY_COPY[this.language.lang()]);

  readonly lang = this.language.lang;

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  /**
   * Net worth per year — the mixed-sign specimen. Values in thousands so the
   * direct labels stay short; three years close below zero, which is what puts
   * the zero rule and the below-zero red to work.
   */
  readonly patrimonioData: BarDatum[] = [
    { key: '2019', value: 412 },
    { key: '2020', value: -186 },
    { key: '2021', value: 298 },
    { key: '2022', value: -94 },
    { key: '2023', value: 341 },
    { key: '2024', value: -27 },
    { key: '2025', value: 587 },
  ];

  /**
   * Mean of the series, so the reference line always describes the data actually
   * plotted rather than a number pasted in beside it.
   */
  readonly patrimonioAverage =
    this.patrimonioData.reduce((sum, d) => sum + d.value, 0) / this.patrimonioData.length;

  /**
   * Wealth by asset class — the horizontal specimen. Long category names and no
   * time dimension, which is exactly when Visa calls for horizontal bars.
   */
  readonly breakdownData = computed<BarDatum[]>(() => [
    { key: this.t().equities, value: 1284 },
    { key: this.t().realEstate, value: 862 },
    { key: this.t().fixedIncome, value: 549 },
    { key: this.t().alternatives, value: 218 },
    { key: this.t().cash, value: 143 },
  ]);

  readonly labels = computed<Record<ButtonV2Variant, string>>(() => ({
    primary: this.t().btnPrimary,
    secondary: this.t().btnSecondary,
    ghost: this.t().btnGhost,
    destructive: this.t().btnDestructive,
  }));

  // Badge — status tones with their canonical example labels (Figma status set).
  readonly badgeTones = computed<{ tone: BadgeV2Tone; label: string }[]>(() => [
    { tone: 'neutral', label: this.t().draft },
    { tone: 'success', label: this.t().active },
    { tone: 'warning', label: this.t().pending },
    { tone: 'critical', label: this.t().overdue },
    { tone: 'info', label: this.t().inReview },
  ]);

  readonly tagLevels: (1 | 2 | 3)[] = [1, 2, 3];

  readonly badgeSizes = ['sm', 'md'] as const;

  readonly meterValues = [20, 55, 100];

  readonly tableHighlightKey = '52006';

  readonly animatedValue = signal(1240);

  setAnimatedValue(value: number): void {
    this.animatedValue.set(value);
  }

  readonly summaryRows: SummaryListV2Row[] = [
    { label: 'Aislamiento de fachada', value: '8.400 €' },
    { label: 'Ventanas de doble acristalamiento', value: '5.250 €' },
    { label: 'Aerotermia', value: '11.900 €' },
    { label: 'Total de la inversión', value: '25.550 €', total: true },
  ];

  readonly meterBefore: ComparisonMeterV2Row = { label: 'Antes', value: '186', unit: 'kWh/m²', amount: 186 };

  readonly meterAfter: ComparisonMeterV2Row = { label: 'Después', value: '74', unit: 'kWh/m²', amount: 74 };

  readonly lineData: LineSeries[] = [
    {
      key: 'Ahorro acumulado',
      points: [
        { x: new Date(2026, 0, 1), y: 0 },
        { x: new Date(2027, 0, 1), y: 1800 },
        { x: new Date(2028, 0, 1), y: 3700 },
        { x: new Date(2029, 0, 1), y: 5700 },
        { x: new Date(2030, 0, 1), y: 7800 },
        { x: new Date(2031, 0, 1), y: 10000 },
      ],
    },
  ];

  readonly dumbbellData: DumbbellDatum[] = [
    { key: 'Calefacción', labelA: 'Antes', labelB: 'Después', valueA: 92, valueB: 31 },
    { key: 'Refrigeración', labelA: 'Antes', labelB: 'Después', valueA: 38, valueB: 19 },
    { key: 'Agua caliente', labelA: 'Antes', labelB: 'Después', valueA: 41, valueB: 16 },
    { key: 'Iluminación', labelA: 'Antes', labelB: 'Después', valueA: 15, valueB: 9 },
  ];

  // Chip — live selection + removable demo state.
  readonly chipSelected = signal(true);

  readonly chipRemovableVisible = signal(true);

  // Chip value segment — selected chip carrying an applied filter value; Clear
  // resets both the selection and the value back to the empty state.
  readonly chipValueSelected = signal(true);

  private readonly chipValueCleared = signal(false);

  readonly chipValue = computed(() =>
    this.chipValueCleared() ? null : this.t().equities,
  );

  clearChipValue(): void {
    this.chipValueCleared.set(true);
  }

  // Table — data-driven demo. Columns exercise every cell kind; alignment is
  // driven by kind (numeric/monetary right-aligned + tabular figures).
  readonly tableDensities: TableV2Density[] = ['compact', 'default', 'comfortable'];

  readonly tableColumns = computed<TableV2Column[]>(() => [
    { key: 'cliente', label: this.t().colClient, kind: 'text', sortable: true },
    { key: 'tipo', label: this.t().colType, kind: 'text' },
    { key: 'posiciones', label: this.t().colPositions, kind: 'numeric', sortable: true },
    { key: 'valor', label: this.t().colValue, kind: 'monetary', sortable: true },
    { key: 'estado', label: this.t().colStatus, kind: 'status', toneKey: 'estadoTone' },
  ]);

  /**
   * Portfolio rows. Client names and amounts are fixtures (untranslated); the
   * status cell renders from `estadoKey` through the copy layer so the badge
   * follows the language like everything else.
   */
  private readonly portfolioFixtures = [
    { id: 1, cliente: 'María García', tipoKey: 'managed', posiciones: 12, valor: '1.240.500 €', estadoKey: 'active', estadoTone: 'success' },
    { id: 2, cliente: 'Grupo Inversor Delta', tipoKey: 'advisory', posiciones: 34, valor: '8.905.120 €', estadoKey: 'inReview', estadoTone: 'info' },
    { id: 3, cliente: 'Fundación Norte', tipoKey: 'managed', posiciones: 8, valor: '512.000 €', estadoKey: 'pending', estadoTone: 'warning' },
    { id: 4, cliente: 'Javier Ruiz', tipoKey: 'pension', posiciones: 5, valor: '98.750 €', estadoKey: 'overdue', estadoTone: 'critical' },
    { id: 5, cliente: 'Sociedad Patrimonial SL', tipoKey: 'advisory', posiciones: 21, valor: '3.410.900 €', estadoKey: 'draft', estadoTone: 'neutral' },
  ];

  private portfolioType(key: string): string {
    const lang = this.language.lang();
    if (key === 'managed') return lang === 'en' ? 'Managed portfolio' : 'Cartera gestionada';
    if (key === 'advisory') return lang === 'en' ? 'Advisory mandate' : 'Mandato asesorado';
    return lang === 'en' ? 'Pension plan' : 'Plan de pensiones';
  }

  private portfolioStatus(key: string): string {
    const copy = this.t();
    if (key === 'active') return copy.active;
    if (key === 'inReview') return copy.inReview;
    if (key === 'pending') return copy.pending;
    if (key === 'overdue') return copy.overdue;
    return copy.draft;
  }

  readonly tableData = computed<Record<string, unknown>[]>(() =>
    this.portfolioFixtures.map((row) => ({
      ...row,
      tipo: this.portfolioType(row.tipoKey),
      estado: this.portfolioStatus(row.estadoKey),
    })),
  );

  // Row actions — the locked pattern: Edit inline (primary icon-button) + a ⋯
  // menu with Duplicate / Delete (danger). ≤2 inline, 3+ collapses to overflow.
  readonly tableActions = computed<TableV2RowAction[]>(() => [
    { key: 'edit', label: this.t().edit, icon: 'edit' },
    { key: 'duplicate', label: this.t().duplicate, icon: 'duplicate', overflow: true },
    { key: 'delete', label: this.t().remove, icon: 'delete', variant: 'danger', overflow: true },
  ]);

  readonly tableSort = signal<TableV2SortState | null>(null);

  readonly tableSelected = signal<Record<string, unknown>[]>([]);

  /**
   * Last row/bulk action, held as a key plus its detail string so the echo
   * re-renders in the active language instead of freezing the label that was
   * current when it happened.
   */
  private readonly lastAction = signal<{ key: string; detail: string } | null>(null);

  readonly tableLastAction = computed(() => {
    const entry = this.lastAction();
    if (!entry) return this.t().none;
    const copy = this.t();
    const label =
      entry.key === 'edit'
        ? copy.edit
        : entry.key === 'duplicate'
          ? copy.duplicate
          : copy.remove;
    return `${label} · ${entry.detail}`;
  });

  /** The table doesn't sort itself; the demo sorts here in reaction to sortChange. */
  readonly tableRows = computed(() => {
    const sort = this.tableSort();
    const rows = [...this.tableData()];
    if (!sort) return rows;
    const num = (v: unknown) =>
      typeof v === 'string' ? Number(v.replace(/[^\d,-]/g, '').replace(',', '.')) : Number(v);
    rows.sort((a, b) => {
      const av = a[sort.column];
      const bv = b[sort.column];
      const cmp =
        sort.column === 'cliente'
          ? String(av).localeCompare(String(bv), 'es')
          : num(av) - num(bv);
      return sort.direction === 'asc' ? cmp : -cmp;
    });
    return rows;
  });

  onTableSort(sort: TableV2SortState | null): void {
    this.tableSort.set(sort);
  }

  onTableSelected(rows: Record<string, unknown>[]): void {
    this.tableSelected.set(rows);
  }

  onTableAction(e: { action: TableV2RowAction; row: Record<string, unknown> }): void {
    this.lastAction.set({ key: e.action.key, detail: String(e.row['cliente']) });
  }

  // ── Apron bulk actions + per-density selection ────────────────────────────────
  // The apron shows on every populated table (not loading / empty). When rows are
  // selected it surfaces a selection chip + these bulk actions as icon buttons.
  readonly bulkActions = computed<TableApronSelectionAction[]>(() => [
    { key: 'delete', label: this.t().remove, icon: 'delete', variant: 'danger' },
  ]);

  /** Selection per density table (they share the same rows but track separately). */
  readonly densitySelected = signal<Record<string, Record<string, unknown>[]>>({
    compact: [],
    default: [],
    comfortable: [],
  });

  /** Safe accessor for a density's selection (dodges noUncheckedIndexedAccess). */
  densitySel(density: string): Record<string, unknown>[] {
    return this.densitySelected()[density] ?? [];
  }

  setDensitySelected(density: string, rows: Record<string, unknown>[]): void {
    this.densitySelected.update((map) => ({ ...map, [density]: rows }));
  }

  clearDensitySelection(density: string): void {
    this.densitySelected.update((map) => ({ ...map, [density]: [] }));
  }

  onCarterasBulk(action: TableApronSelectionAction): void {
    this.lastAction.set({
      key: action.key,
      detail: `${this.tableSelected().length} ${this.t().apronPortfolioPlural}`,
    });
    this.onTableSelected([]);
  }

  onDensityBulk(density: string, action: TableApronSelectionAction): void {
    const n = this.densitySel(density).length;
    this.lastAction.set({
      key: action.key,
      detail: `${n} ${this.t().apronPortfolioPlural} (${density})`,
    });
    this.clearDensitySelection(density);
  }

  // ── Table apron — search + single-select status filter + live-count pill ──────
  // The page owns the filter/search state; the table renders the resolved rows
  // and replays the blur-and-fade cascade on every filter change (revealKey);
  // the apron reads out "shown / total" + the active filters as removable tokens.
  readonly orderColumns = computed<TableV2Column[]>(() => [
    { key: 'pedido', label: this.t().colOrder, kind: 'text' },
    { key: 'cliente', label: this.t().colClient, kind: 'text' },
    { key: 'total', label: this.t().colTotal, kind: 'monetary' },
    { key: 'estado', label: this.t().colStatus, kind: 'status', toneKey: 'estadoTone' },
  ]);

  readonly orderStatusFilters = computed<{ key: string; label: string }[]>(() => [
    { key: 'todos', label: this.t().all },
    { key: 'nuevo', label: this.t().filterNew },
    { key: 'atrasado', label: this.t().filterLate },
    { key: 'cerrado', label: this.t().filterClosed },
  ]);

  /** Order rows. Names and amounts are fixtures; the status cell resolves via copy. */
  private readonly orderFixtures = [
    { id: '52000', pedido: '#52000', cliente: 'Ava Bennett', total: '2.400,00 €', estadoTone: 'info', estadoKey: 'nuevo' },
    { id: '52003', pedido: '#52003', cliente: 'Tessa Foster', total: '3.600,00 €', estadoTone: 'info', estadoKey: 'nuevo' },
    { id: '52006', pedido: '#52006', cliente: 'Reed Ellison', total: '750,00 €', estadoTone: 'warning', estadoKey: 'atrasado' },
    { id: '52009', pedido: '#52009', cliente: 'Noah Holloway', total: '7.200,00 €', estadoTone: 'info', estadoKey: 'nuevo' },
    { id: '52012', pedido: '#52012', cliente: 'Isla Quimby', total: '2.400,00 €', estadoTone: 'success', estadoKey: 'cerrado' },
    { id: '52015', pedido: '#52015', cliente: 'Wren Iverson', total: '3.600,00 €', estadoTone: 'warning', estadoKey: 'atrasado' },
    { id: '52018', pedido: '#52018', cliente: 'Milo Hartley', total: '750,00 €', estadoTone: 'success', estadoKey: 'cerrado' },
    { id: '52021', pedido: '#52021', cliente: 'June Alvarez', total: '7.200,00 €', estadoTone: 'info', estadoKey: 'nuevo' },
    { id: '52024', pedido: '#52024', cliente: 'Ava Bennett', total: '2.400,00 €', estadoTone: 'warning', estadoKey: 'atrasado' },
    { id: '52027', pedido: '#52027', cliente: 'Tessa Foster', total: '3.600,00 €', estadoTone: 'success', estadoKey: 'cerrado' },
    { id: '52030', pedido: '#52030', cliente: 'Reed Ellison', total: '750,00 €', estadoTone: 'info', estadoKey: 'nuevo' },
    { id: '52033', pedido: '#52033', cliente: 'Noah Holloway', total: '7.200,00 €', estadoTone: 'success', estadoKey: 'cerrado' },
  ];

  private orderStatusLabel(key: string): string {
    const copy = this.t();
    if (key === 'nuevo') return copy.filterNew;
    if (key === 'atrasado') return copy.filterLate;
    return copy.filterClosed;
  }

  readonly orderData = computed<Record<string, unknown>[]>(() =>
    this.orderFixtures.map((row) => ({
      ...row,
      estado: this.orderStatusLabel(row.estadoKey),
    })),
  );

  readonly orderStatus = signal<string>('todos');

  readonly orderSearch = signal<string>('');

  setOrderStatus(key: string): void {
    this.orderStatus.set(key);
  }

  setOrderSearch(value: string): void {
    this.orderSearch.set(value);
  }

  /** Rows after the status filter + free-text search (the page filters, not the table). */
  readonly visibleOrders = computed(() => {
    const status = this.orderStatus();
    const query = this.orderSearch().trim().toLowerCase();
    return this.orderData().filter((row) => {
      if (status !== 'todos' && row['estadoKey'] !== status) return false;
      if (!query) return true;
      const haystack = `${String(row['cliente'])} ${String(row['pedido'])}`.toLowerCase();
      return haystack.includes(query);
    });
  });

  /** Change signature — any filter change re-keys the rows and replays the reveal. */
  readonly orderRevealKey = computed(() => `${this.orderStatus()}|${this.orderSearch().trim()}`);

  /** Active filters as apron tokens (a selected non-"todos" status + a search term). */
  readonly apronTokens = computed<TableApronToken[]>(() => {
    const tokens: TableApronToken[] = [];
    const status = this.orderStatus();
    if (status !== 'todos') {
      const label = this.orderStatusFilters().find((f) => f.key === status)?.label ?? status;
      tokens.push({ id: 'estado', label, icon: 'filter' });
    }
    const query = this.orderSearch().trim();
    if (query) {
      tokens.push({ id: 'buscar', label: query, icon: 'search' });
    }
    return tokens;
  });

  onApronDismiss(token: TableApronToken): void {
    if (token.id === 'estado') this.orderStatus.set('todos');
    if (token.id === 'buscar') this.orderSearch.set('');
  }

  /** Typeahead preview for afi-search-v2: the current matches, capped, mapped to
   *  suggestion rows (label = client, description = order · status, trailing = total). */
  readonly orderSuggestions = computed<SearchV2Suggestion[]>(() => {
    if (!this.orderSearch().trim()) return [];
    return this.visibleOrders()
      .slice(0, 6)
      .map((row) => ({
        id: String(row['id']),
        label: String(row['cliente']),
        description: `${String(row['pedido'])} · ${String(row['estado'])}`,
        trailing: String(row['total']),
      }));
  });

  // Energy scale and label.
  readonly grades = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  readonly labelSizes: EnergyLabelV2Size[] = ['xs', 'inline', 'cell', 'sm', 'md', 'lg'];
  readonly pickedGrade = signal('C');
  readonly scaleShown = signal(true);
  private readonly leavingScale = viewChild(EnergyScaleV2Component);

  /** Plays the scale's exit, then puts it back so the demo can run again. */
  async leaveScale(): Promise<void> {
    await this.leavingScale()?.leave();
    this.scaleShown.set(false);
    setTimeout(() => this.scaleShown.set(true), 600);
  }

  // Trend and KPI cards — twelve months of sample data.
  readonly trendUp = [3, 4, 4, 6, 7, 7, 9, 12, 14, 15, 17, 19];
  readonly trendDown = [19, 18, 18, 16, 15, 13, 12, 11, 9, 8, 7, 6];
  readonly trendFlat = [9, 10, 9, 10, 9, 9, 10, 9, 10, 9, 10, 9];
  readonly kpiPoint: KpiTrendCardV2Point = { index: 8, label: 'Septiembre', date: '2026' };

  readonly avatarSizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
}
