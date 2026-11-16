import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  AccordionV2Component,
  BudgetMenuComponent,
  ButtonV2Component,
  CalloutV2Component,
  ChipV2Component,
  DialogV2Component,
  DrawerV2Component,
  PopoverV2Component,
  RecoverPopoverComponent,
  ToastV2Component,
  TooltipComponent,
} from '@coherence/ui';
import type {
  BudgetMenuOption,
  ButtonV2Variant,
  DialogV2CloseReason,
  DialogV2Size,
  DrawerV2CloseReason,
  DrawerV2Size,
} from '@coherence/ui';

import { LanguageService } from '../../../../../services/language.service';
import { WorkbenchComponentFrameComponent } from '../../workbench-component-frame/workbench-component-frame.component';
import { injectWorkbenchSlug } from '../../workbench.catalog';
import { FEEDBACK_COPY } from './workbench-feedback.copy';

/** A filter option: a stable id for state, a translated label for display. */
interface FilterOption {
  id: string;
  label: string;
}

/**
 * Workbench — Feedback and overlays.
 *
 * One group page of the identity v2 workbench, lazy-loaded under the shared
 * shell (`/workbench/feedback/<component>`). The route names the component; the
 * frame (breadcrumb, H1, docs region, prev / next) wraps its sections, and this
 * page owns those sections, their demo state and their bilingual copy.
 */
@Component({
  selector: 'site-workbench-feedback-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WorkbenchComponentFrameComponent,
    AccordionV2Component,
    BudgetMenuComponent,
    ButtonV2Component,
    CalloutV2Component,
    ChipV2Component,
    DialogV2Component,
    DrawerV2Component,
    PopoverV2Component,
    RecoverPopoverComponent,
    ToastV2Component,
    TooltipComponent,
  ],
  templateUrl: './workbench-feedback.page.html',
  styleUrls: ['./workbench-feedback.page.scss'],
})
export class WorkbenchFeedbackPage {
  private readonly language = inject(LanguageService);

  /** Every rendered string resolves through here. */
  readonly t = computed(() => FEEDBACK_COPY[this.language.lang()]);

  /** The component this route shows; the frame and the template render only that one. */
  readonly slug = injectWorkbenchSlug();

  // ── Toast demo state (the consumer owns visibility + timer) ───────────────
  readonly toastVisible = signal(false);

  private readonly toastKind = signal<'undo' | 'shortcut' | 'plain'>('undo');

  readonly toastShowUndo = signal(true);

  readonly toastShortcut = signal<string[]>([]);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly toastMessage = computed(() =>
    this.toastKind() === 'plain' ? this.t().toastReportReady : this.t().toastStatusChanged,
  );

  showToastDemo(kind: 'undo' | 'shortcut' | 'plain'): void {
    this.toastKind.set(kind);
    this.toastShowUndo.set(kind !== 'plain');
    this.toastShortcut.set(kind === 'shortcut' ? ['⌘', 'Z'] : []);
    this.toastVisible.set(true);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastVisible.set(false), 5000);
  }

  hideToastDemo(): void {
    clearTimeout(this.toastTimer);
    this.toastVisible.set(false);
  }

  readonly labels = computed<Record<ButtonV2Variant, string>>(() => ({
    primary: this.t().btnPrimary,
    secondary: this.t().btnSecondary,
    ghost: this.t().btnGhost,
    destructive: this.t().btnDestructive,
  }));

  // Dialog — one instance driven by the size buttons; last close reason echoed.
  // The reason is an API value ('button' / 'backdrop' / 'escape'), so it is shown
  // verbatim in both languages rather than translated.
  readonly dialogSizes: DialogV2Size[] = ['sm', 'md', 'lg', 'xl', 'xxl'];

  readonly dialogSize = signal<DialogV2Size>('sm');

  readonly dialogOpen = signal(false);

  readonly dialogClosedReason = signal<string>('—');

  openDialog(size: DialogV2Size): void {
    this.dialogSize.set(size);
    this.dialogOpen.set(true);
  }

  onDialogClose(reason: DialogV2CloseReason): void {
    this.dialogOpen.set(false);
    this.dialogClosedReason.set(reason);
  }

  // Destructive confirm — a delete flow. Stores the OUTCOME KEY, not its text,
  // so the echo follows a later language switch.
  readonly deleteDialogOpen = signal(false);

  private readonly deleteOutcomeKey = signal<'deleted' | 'cancelled' | null>(null);

  readonly deleteOutcome = computed(() => this.outcomeText(this.deleteOutcomeKey()));

  onConfirmDelete(): void {
    this.deleteDialogOpen.set(false);
    this.deleteOutcomeKey.set('deleted');
  }

  onCancelDelete(): void {
    this.deleteDialogOpen.set(false);
    this.deleteOutcomeKey.set('cancelled');
  }

  /** Resolve an outcome key to text in the active language. */
  private outcomeText(key: 'deleted' | 'cancelled' | 'applied' | null): string {
    if (key === 'deleted') return this.t().deleted;
    if (key === 'cancelled') return this.t().cancelled;
    if (key === 'applied') return this.t().filtersApplied;
    return this.t().none;
  }

  // Drawer — one instance driven by the size buttons; last close reason echoed.
  readonly drawerSizes: DrawerV2Size[] = ['sm', 'md', 'wide', 'lg'];

  readonly drawerSize = signal<DrawerV2Size>('sm');

  readonly drawerOpen = signal(false);

  readonly drawerClosedReason = signal<string>('—');

  openDrawer(size: DrawerV2Size): void {
    this.drawerSize.set(size);
    this.drawerOpen.set(true);
  }

  onDrawerClose(reason: DrawerV2CloseReason): void {
    this.drawerOpen.set(false);
    this.drawerClosedReason.set(reason);
  }

  // Filter panel — a projected-content example: chip filters + apply/clear footer.
  readonly filterDrawerOpen = signal(false);

  private readonly filterOutcomeKey = signal<'applied' | 'cancelled' | null>(null);

  readonly filterOutcome = computed(() => this.outcomeText(this.filterOutcomeKey()));

  // Chip filters are controlled here so clicks toggle and stick — chip-v2's
  // `selected` is a two-way model, so binding it to a constant wouldn't reflect
  // interaction. The Set holds stable IDS, never labels: keying on the visible
  // text would drop every selection the moment the language changed.
  readonly statusFilters = computed<FilterOption[]>(() => [
    { id: 'active', label: this.t().active },
    { id: 'pending', label: this.t().pending },
    { id: 'archived', label: this.t().archived },
  ]);

  readonly categoryFilters = computed<FilterOption[]>(() => [
    { id: 'income', label: this.t().filterIncome },
    { id: 'expense', label: this.t().filterExpense },
    { id: 'transfer', label: this.t().filterTransfer },
    { id: 'adjustment', label: this.t().filterAdjustment },
  ]);

  readonly dateFilters = computed<FilterOption[]>(() => [
    { id: '7d', label: this.t().filter7Days },
    { id: '30d', label: this.t().filter30Days },
    { id: 'quarter', label: this.t().filterLastQuarter },
    { id: 'custom', label: this.t().filterCustom },
  ]);

  readonly selectedFilters = signal<Set<string>>(
    new Set(['active', 'income', 'expense', '30d']),
  );

  toggleFilter(id: string): void {
    this.selectedFilters.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  onApplyFilters(): void {
    this.filterDrawerOpen.set(false);
    this.filterOutcomeKey.set('applied');
  }

  onCancelFilters(): void {
    this.filterDrawerOpen.set(false);
    this.filterOutcomeKey.set('cancelled');
  }


  // ─── Afi Apps primitives + Sarevi patterns ────────────────────────────────
  // Data fixtures only: realistic Spanish specimens, untranslated on purpose
  // (see the copy file's header). Section titles are code-style literals.

  readonly tooltipPositions = ['top', 'bottom', 'left', 'right', 'auto'] as const;

  readonly toastEndVisible = signal(false);

  readonly popoverOpen = signal(false);

  readonly accordionOpen = signal(true);

  readonly budgetOptions: BudgetMenuOption[] = [
    { value: 'afi', title: 'Con Afi', description: 'Le preparamos el presupuesto con instaladores de confianza.' },
    { value: 'own', title: 'Con mi instalador', description: 'Introduzca los importes que ya le han dado.' },
  ];

  readonly lastMeasure = signal('—');

  onMeasureAction(name: string): void {
    this.lastMeasure.set(name);
  }

  toggleToastEnd(): void {
    this.toastEndVisible.update((v) => !v);
  }

  // Toast — a custom action label and a toast held inside a container.
  readonly toastCustomVisible = signal(false);
  readonly toastContainerVisible = signal(false);
  private extraToastTimers: ReturnType<typeof setTimeout>[] = [];

  showToastCustom(): void {
    this.toastCustomVisible.set(true);
    this.extraToastTimers.push(setTimeout(() => this.toastCustomVisible.set(false), 5000));
  }

  showToastContainer(): void {
    this.toastContainerVisible.set(true);
    this.extraToastTimers.push(setTimeout(() => this.toastContainerVisible.set(false), 5000));
  }
}
