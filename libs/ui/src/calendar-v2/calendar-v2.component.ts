import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';

import { calAdd, calAddMonths, calDay, calKey, calMonthStart, calSame } from './calendar-dates';

export interface CalendarV2Labels {
  prev: string;
  next: string;
}

interface DayCell {
  date: Date;
  key: string;
  day: number;
  label: string;
  dayClass: string;
  cellClass: string;
  selected: boolean;
  today: boolean;
  disabled: boolean;
  tab: boolean;
}

/**
 * Calendar — identity v2 (Afi Apps Design System → Calendar).
 *
 * One month as a grid of days. Shows a single date (`start`) or a range
 * (`start`..`end`) with a band between the ends, and previews the range while the
 * pointer is over a day after `start` and `end` is empty. `picked` says which day
 * was chosen; the caller decides what a pick means. Weeks start on Monday
 * (`weekStart` 1) and text follows `locale` (es-ES). `min` / `max` grey days out.
 *
 * Keyboard: arrows move by day and week, Home / End go to the start / end of the
 * week, Page Up / Down change month (Shift = year). One day is in the tab order.
 * A11y: a grid with column headers (full weekday names), every day is a button
 * labelled "lunes, 16 de noviembre de 2026", today has `aria-current="date"`,
 * selected days `aria-selected`, and the month name is announced when it changes.
 * Not a text field: for a pair of dates use DateRange v2. No motion.
 */
@Component({
  selector: 'afi-calendar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-v2.component.html',
  styleUrls: ['./calendar-v2.component.scss'],
})
export class CalendarV2Component {
  readonly start = input<Date | null>(null);
  readonly end = input<Date | null>(null);
  /** Controlled month to show; leave unset to let the calendar own it. */
  readonly month = input<Date | null>(null);
  readonly min = input<Date | null>(null);
  readonly max = input<Date | null>(null);
  /** Fixes "today" for previews and tests. */
  readonly today = input<Date | null>(null);
  readonly locale = input<string>('es-ES');
  readonly weekStart = input<number>(1);
  readonly labels = input<Partial<CalendarV2Labels> | null>(null);

  readonly picked = output<Date>();
  readonly monthChange = output<Date>();

  private readonly injector = inject(Injector);
  private readonly grid = viewChild<ElementRef<HTMLElement>>('grid');

  private readonly now = computed(() => calDay(this.today() ?? new Date()));
  private readonly lo = computed(() => (this.min() ? calDay(this.min()!) : null));
  private readonly hi = computed(() => (this.max() ? calDay(this.max()!) : null));
  private readonly ownView = signal<Date | null>(null);
  protected readonly shown = computed(() => {
    const m = this.month();
    if (m) return calMonthStart(m);
    return this.ownView() ?? calMonthStart(this.start() ?? this.end() ?? this.now());
  });
  private readonly focusDate = signal<Date | null>(null);
  private readonly hover = signal<Date | null>(null);
  private wantFocus = false;

  protected readonly L = computed<CalendarV2Labels>(() => ({ prev: 'Mes anterior', next: 'Mes siguiente', ...(this.labels() ?? {}) }));
  private readonly fmt = (o: Intl.DateTimeFormatOptions): Intl.DateTimeFormat => new Intl.DateTimeFormat(this.locale(), o);

  protected readonly title = computed(() => {
    const t = this.fmt({ month: 'long', year: 'numeric' }).format(this.shown());
    return t.charAt(0).toUpperCase() + t.slice(1);
  });
  protected readonly heads = computed(() => {
    const mon = calAdd(new Date(2024, 0, 7), this.weekStart());
    return Array.from({ length: 7 }, (_, i) => {
      const d = calAdd(mon, i);
      return { short: this.fmt({ weekday: 'narrow' }).format(d), long: this.fmt({ weekday: 'long' }).format(d) };
    });
  });

  protected readonly rows = computed<(DayCell | null)[][]>(() => {
    const shown = this.shown();
    const from = this.start();
    const to = this.end();
    const hover = this.hover();
    const now = this.now();
    const first = new Date(shown.getFullYear(), shown.getMonth(), 1);
    const lead = (first.getDay() - this.weekStart() + 7) % 7;
    const rangeEnd = to ?? (from && hover && hover >= from ? hover : null);
    const focus = this.focusDate() ?? calDay(from ?? to ?? now);
    const inShown = (d: Date): boolean => d.getMonth() === shown.getMonth() && d.getFullYear() === shown.getFullYear();
    const tabDate = inShown(focus) ? focus : first;
    const labelFmt = this.fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const cells: (Date | null)[] = Array.from({ length: 42 }, (_, i) => {
      const d = calAdd(first, i - lead);
      return d.getMonth() === shown.getMonth() ? d : null;
    });
    const rows: (DayCell | null)[][] = [];
    for (let r = 0; r < 6; r++) {
      rows.push(
        cells.slice(r * 7, r * 7 + 7).map((d) => {
          if (!d) return null;
          const isStart = calSame(d, from);
          const isEnd = calSame(d, to) || (!to && !!rangeEnd && calSame(d, rangeEnd) && !calSame(d, from));
          const inside = !!from && !!rangeEnd && d > from && d < rangeEnd;
          const disabled = !!((this.lo() && d < this.lo()!) || (this.hi() && d > this.hi()!));
          const dayParts = ['afi-calendar-v2__day'];
          if (isStart) dayParts.push('afi-calendar-v2__day--start');
          if (isEnd) dayParts.push('afi-calendar-v2__day--end');
          if (inside) dayParts.push('afi-calendar-v2__day--in');
          if (calSame(d, now)) dayParts.push('afi-calendar-v2__day--today');
          const cellParts = ['afi-calendar-v2__cell'];
          if (from && rangeEnd && (inside || (isStart && !calSame(from, rangeEnd)) || isEnd)) cellParts.push('afi-calendar-v2__cell--band');
          if (isStart && rangeEnd && !calSame(from, rangeEnd)) cellParts.push('afi-calendar-v2__cell--band-start');
          if (isEnd && from) cellParts.push('afi-calendar-v2__cell--band-end');
          return {
            date: d,
            key: calKey(d),
            day: d.getDate(),
            label: labelFmt.format(d),
            dayClass: dayParts.join(' '),
            cellClass: cellParts.join(' '),
            selected: isStart || calSame(d, to),
            today: calSame(d, now),
            disabled,
            tab: calSame(d, tabDate),
          };
        }),
      );
    }
    return rows;
  });

  constructor() {
    // Keep the roving focus in step with the shown range when it changes from outside.
    effect(() => {
      const d = this.start() ?? this.end();
      untracked(() => {
        if (d) this.focusDate.set(calDay(d));
      });
    });
  }

  private clamp(d: Date): Date {
    const lo = this.lo();
    const hi = this.hi();
    return lo && d < lo ? lo : hi && d > hi ? hi : d;
  }
  protected goMonth(d: Date): void {
    const m = calMonthStart(d);
    if (!this.month()) this.ownView.set(m);
    this.monthChange.emit(m);
  }
  protected step(dir: 1 | -1): void {
    const s = this.shown();
    this.goMonth(new Date(s.getFullYear(), s.getMonth() + dir, 1));
  }
  private move(d: Date): void {
    const n = this.clamp(d);
    this.focusDate.set(n);
    this.wantFocus = true;
    const s = this.shown();
    if (n.getMonth() !== s.getMonth() || n.getFullYear() !== s.getFullYear()) this.goMonth(n);
    this.focusSoon();
  }
  private focusSoon(): void {
    afterNextRender(
      () => {
        if (!this.wantFocus) return;
        this.wantFocus = false;
        this.focusButton();
      },
      { injector: this.injector },
    );
  }
  private focusButton(): void {
    const f = this.focusDate();
    const grid = this.grid()?.nativeElement;
    if (!grid) return;
    const target = (f && grid.querySelector<HTMLElement>(`button[data-date="${calKey(f)}"]`)) ?? grid.querySelector<HTMLElement>('button[tabindex="0"]');
    target?.focus();
  }
  /** Moves focus to the roving day (used by DateRange when the panel opens). */
  focusDay(): void {
    this.focusButton();
  }

  protected onKey(e: KeyboardEvent, d: Date): void {
    const k = e.key;
    const ws = this.weekStart();
    const off = (d.getDay() - ws + 7) % 7;
    let n: Date | null = null;
    if (k === 'ArrowLeft') n = calAdd(d, -1);
    else if (k === 'ArrowRight') n = calAdd(d, 1);
    else if (k === 'ArrowUp') n = calAdd(d, -7);
    else if (k === 'ArrowDown') n = calAdd(d, 7);
    else if (k === 'Home') n = calAdd(d, -off);
    else if (k === 'End') n = calAdd(d, 6 - off);
    else if (k === 'PageUp') n = calAddMonths(d, e.shiftKey ? -12 : -1);
    else if (k === 'PageDown') n = calAddMonths(d, e.shiftKey ? 12 : 1);
    if (n) {
      e.preventDefault();
      this.move(n);
    }
  }
  protected pick(c: DayCell): void {
    this.focusDate.set(c.date);
    this.picked.emit(c.date);
  }
  protected setHover(d: Date | null): void {
    this.hover.set(d);
  }
  protected onFocusDay(d: Date): void {
    this.focusDate.set(d);
  }
}
