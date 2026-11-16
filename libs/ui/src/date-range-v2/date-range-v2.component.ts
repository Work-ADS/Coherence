import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';
import { CalendarV2Component } from '../calendar-v2/calendar-v2.component';
import { calDay } from '../calendar-v2/calendar-dates';
import { PopoverV2Component } from '../popover-v2/popover-v2.component';

export interface DateRangeV2Value {
  start: Date | null;
  end: Date | null;
}
export interface DateRangeV2Preset {
  label: string;
  range: () => [Date, Date];
}
export interface DateRangeV2Labels {
  from: string;
  to: string;
  placeholder: string;
  pickFrom: string;
  pickTo: string;
  dialog: string;
  close: string;
  clear: string;
  format: string;
  order: string;
  outside: string;
  prev: string;
  next: string;
  last7: string;
  last30: string;
  thisMonth: string;
  lastMonth: string;
  thisQuarter: string;
  presets: string;
}

type Key = 'from' | 'to';
let uid = 0;

const DEFAULTS: DateRangeV2Labels = {
  from: 'Desde',
  to: 'Hasta',
  placeholder: 'dd/mm/aaaa',
  pickFrom: 'Elegir fecha de inicio',
  pickTo: 'Elegir fecha de fin',
  dialog: 'Elegir fechas',
  close: 'Cerrar',
  clear: 'Borrar fechas',
  format: 'Use dd/mm/aaaa',
  order: '«Hasta» no puede ser anterior a «Desde»',
  outside: 'Fecha fuera del rango permitido',
  prev: 'Mes anterior',
  next: 'Mes siguiente',
  last7: 'Últimos 7 días',
  last30: 'Últimos 30 días',
  thisMonth: 'Este mes',
  lastMonth: 'Mes anterior',
  thisQuarter: 'Este trimestre',
  presets: 'Atajos',
};

const fmt = (d: Date | null): string => (d ? `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` : '');
const parse = (t: string | null | undefined): Date | null => {
  const m = String(t ?? '').trim().match(/^(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})$/);
  if (!m) return null;
  const d = new Date(+m[3]!, +m[2]! - 1, +m[1]!);
  return d.getMonth() === +m[2]! - 1 && d.getDate() === +m[1]! ? d : null;
};

/**
 * DateRange — identity v2 (Afi Apps Design System → DateRange).
 *
 * "Desde" and "Hasta" as two text fields (dd/mm/aaaa, typed or pasted) with a
 * calendar button in each, plus one calendar panel (Popover v2) with shortcuts:
 * Últimos 7 días, Últimos 30 días, Este mes, Mes anterior, Este trimestre.
 * `start` / `end` are Dates or null; `rangeChange({ start, end })` fires when a
 * valid date is typed or picked, or a field is emptied (a half-typed date does not).
 *
 * Picking: the button next to "Desde" starts on the first date; picking it moves
 * on to the second; picking the second closes the panel and returns focus to that
 * field's button. A day before the start restarts the range; a shortcut sets both
 * and closes; "Borrar fechas" empties both. Esc closes and returns focus.
 * Checks: typed text is checked on blur ("Use dd/mm/aaaa"); "Hasta" before "Desde"
 * is flagged under "Hasta"; `min` / `max` are enforced.
 * While the calendar is open, the field it fills carries `afi-input-v2__field--active`
 * (focus ring + soft halo). On phones the panel becomes a bottom sheet (Popover v2).
 */
@Component({
  selector: 'afi-date-range-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonV2Component, CalendarV2Component, PopoverV2Component],
  templateUrl: './date-range-v2.component.html',
  styleUrls: ['./date-range-v2.component.scss'],
})
export class DateRangeV2Component {
  readonly start = input<Date | null>(null);
  readonly end = input<Date | null>(null);
  readonly min = input<Date | null>(null);
  readonly max = input<Date | null>(null);
  readonly today = input<Date | null>(null);
  readonly locale = input<string>('es-ES');
  /** `false` removes the shortcuts; an array replaces them. */
  readonly presets = input<boolean | DateRangeV2Preset[]>(true);
  readonly fromLabel = input<string | null>(null);
  readonly toLabel = input<string | null>(null);
  readonly labels = input<Partial<DateRangeV2Labels> | null>(null);

  readonly rangeChange = output<DateRangeV2Value>();

  private readonly injector = inject(Injector);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly calendar = viewChild(CalendarV2Component);

  protected readonly uid = ++uid;
  protected readonly L = computed<DateRangeV2Labels>(() => ({ ...DEFAULTS, ...(this.labels() ?? {}) }));
  // Own copy of the range, kept in step with the inputs so it works controlled or not.
  protected readonly from = signal<Date | null>(null);
  protected readonly to = signal<Date | null>(null);
  protected readonly draft = signal<Record<Key, string | null>>({ from: null, to: null });
  protected readonly touched = signal<Record<Key, boolean>>({ from: false, to: false });
  protected readonly open = signal(false);
  protected readonly pick = signal<Key>('from');
  private last: Key = 'from';
  private returnFocus = false;
  private openAtDown = false;

  protected readonly panelWidth = 'calc(var(--dimension-90) - var(--dimension-5))';
  private readonly t0 = computed(() => calDay(this.today() ?? new Date()));
  protected readonly list = computed<DateRangeV2Preset[]>(() => {
    const p = this.presets();
    if (p === false) return [];
    if (Array.isArray(p)) return p;
    const t = this.t0();
    const q0 = new Date(t.getFullYear(), Math.floor(t.getMonth() / 3) * 3, 1);
    const L = this.L();
    return [
      { label: L.last7, range: () => [new Date(t.getFullYear(), t.getMonth(), t.getDate() - 6), t] },
      { label: L.last30, range: () => [new Date(t.getFullYear(), t.getMonth(), t.getDate() - 29), t] },
      { label: L.thisMonth, range: () => [new Date(t.getFullYear(), t.getMonth(), 1), new Date(t.getFullYear(), t.getMonth() + 1, 0)] },
      { label: L.lastMonth, range: () => [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)] },
      { label: L.thisQuarter, range: () => [q0, new Date(q0.getFullYear(), q0.getMonth() + 3, 0)] },
    ];
  });
  protected readonly fields = computed(() => {
    const L = this.L();
    return [
      { k: 'from' as Key, label: this.fromLabel() ?? L.from, pickLabel: L.pickFrom },
      { k: 'to' as Key, label: this.toLabel() ?? L.to, pickLabel: L.pickTo },
    ];
  });

  constructor() {
    effect(() => {
      const s = this.start();
      untracked(() => this.from.set(s));
    });
    effect(() => {
      const e = this.end();
      untracked(() => this.to.set(e));
    });
    // Focus the calendar day when the panel opens.
    effect(() => {
      if (!this.open()) return;
      // After the popover has mounted and moved focus into its panel.
      untracked(() => afterNextRender(() => this.focusCalendar(12), { injector: this.injector }));
    });
    // Return focus to the field button after Esc / the panel's own close / a completed pick.
    effect(() => {
      if (this.open() || !this.returnFocus) return;
      this.returnFocus = false;
      untracked(() => this.buttonFor(this.last)?.focus());
    });
  }

  /**
   * The popover mounts its panel and moves focus into it a few ticks after `open`
   * flips; keep claiming the calendar day for a few ticks so it wins.
   */
  private focusCalendar(frames: number): void {
    setTimeout(() => {
      if (!this.open()) return;
      if (!document.activeElement?.closest('afi-calendar-v2')) this.calendar()?.focusDay();
      if (frames > 0) this.focusCalendar(frames - 1);
    }, 30);
  }

  protected id(k: Key): string {
    return `afi-date-range-v2-${this.uid}-${k}`;
  }
  private buttonFor(k: Key): HTMLElement | null {
    return this.root().nativeElement.querySelector<HTMLElement>(`[data-open="${k}"]`);
  }
  private inRange(d: Date): boolean {
    const lo = this.min();
    const hi = this.max();
    return !((lo && d < calDay(lo)) || (hi && d > calDay(hi)));
  }
  private emit(f: Date | null, t: Date | null): void {
    this.from.set(f);
    this.to.set(t);
    this.rangeChange.emit({ start: f, end: t });
  }

  protected text(k: Key): string {
    const d = this.draft()[k];
    return d != null ? d : fmt(k === 'from' ? this.from() : this.to());
  }
  protected onType(k: Key, v: string): void {
    this.draft.update((d) => ({ ...d, [k]: v }));
    this.touched.update((x) => ({ ...x, [k]: false }));
    if (!v.trim()) {
      this.emit(k === 'from' ? null : this.from(), k === 'to' ? null : this.to());
      return;
    }
    const d = parse(v);
    if (d && this.inRange(d)) this.emit(k === 'from' ? d : this.from(), k === 'to' ? d : this.to());
  }
  protected onBlur(k: Key): void {
    this.touched.update((x) => ({ ...x, [k]: true }));
    const v = this.draft()[k];
    const d = parse(v);
    if (v == null || !v.trim() || (d && this.inRange(d))) this.draft.update((x) => ({ ...x, [k]: null }));
  }
  protected error(k: Key): string {
    const L = this.L();
    const v = this.draft()[k];
    if (v != null && v.trim() && this.touched()[k]) {
      const d = parse(v);
      if (!d) return L.format;
      if (!this.inRange(d)) return L.outside;
    }
    const f = this.from();
    const t = this.to();
    if (k === 'to' && f && t && t < f && (this.draft().to == null || parse(this.draft().to))) return L.order;
    return '';
  }

  // — opening / closing —
  protected onButtonDown(): void {
    // The popover closes on any pointerdown outside it; remember it was open to avoid an instant reopen.
    this.openAtDown = this.open();
  }
  protected onButton(k: Key): void {
    if (this.openAtDown && this.last === k) {
      this.openAtDown = false;
      this.open.set(false);
      return;
    }
    this.openAtDown = false;
    this.last = k;
    this.pick.set(k);
    this.open.set(true);
  }
  protected onOpenChange(v: boolean): void {
    this.open.set(v);
  }
  /** Esc or the panel's own × close: the popover closes itself, we hand focus back. */
  protected onRootKey(): void {
    if (this.open()) this.returnFocus = true;
  }
  protected onRootClick(e: Event): void {
    if ((e.target as HTMLElement).closest('.afi-popover-v2__close')) this.returnFocus = true;
  }
  protected closeWithFocus(): void {
    this.returnFocus = true;
    this.open.set(false);
  }

  protected onCalendarPick(d: Date): void {
    this.draft.set({ from: null, to: null });
    const to = this.to();
    const from = this.from();
    if (this.pick() === 'from') {
      this.emit(d, to && to >= d ? to : null);
      this.pick.set('to');
      this.last = 'to';
    } else if (from && d < from) {
      this.emit(d, null);
    } else {
      this.emit(from, d);
      this.closeWithFocus();
    }
  }
  protected applyPreset(p: DateRangeV2Preset): void {
    const r = p.range();
    this.draft.set({ from: null, to: null });
    this.emit(r[0], r[1]);
    this.closeWithFocus();
  }
  protected clear(): void {
    this.draft.set({ from: null, to: null });
    this.emit(null, null);
    this.pick.set('from');
    this.last = 'from';
  }
}
