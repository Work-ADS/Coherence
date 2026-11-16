import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';

let nextId = 0;

/**
 * Slider — identity v2 (foundations-modern).
 *
 * A labelled range with an editable value chip (loan amount, term). The track
 * fills in the brand colour up to the thumb; a typed value is clamped to
 * `min..max` and rounded to `step` on blur or Enter. `format(v)` formats the
 * chip value (default `es-ES`); scale labels default to min / max with the unit.
 * `value` is two-way (`[(value)]`).
 */
@Component({
  selector: 'afi-slider-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './slider-v2.component.html',
  styleUrls: ['./slider-v2.component.scss'],
})
export class SliderV2Component {
  readonly label = input.required<string>();
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly value = model<number | null>(null);
  readonly unit = input<string | null>(null);
  readonly format = input<((v: number) => string) | null>(null);
  readonly minLabel = input<string | null>(null);
  readonly maxLabel = input<string | null>(null);

  private readonly uid = nextId++;
  readonly rangeId = `afi-slider-v2-r-${this.uid}`;
  readonly numberId = `afi-slider-v2-n-${this.uid}`;

  private readonly draft = signal<string | null>(null);

  /** Current value, falling back to `min` while unbound. */
  readonly current = computed(() => this.value() ?? this.min());
  readonly pct = computed(() => {
    const span = this.max() - this.min() || 1;
    return ((this.current() - this.min()) / span).toFixed(4);
  });
  readonly shown = computed(() => this.draft() ?? this.fmt(this.current()));
  readonly chars = computed(() => String(this.shown()).length);
  readonly valueText = computed(() => this.fmt(this.current()) + (this.unit() ? ` ${this.unit()}` : ''));
  readonly numberLabel = computed(() => this.label() + (this.unit() ? ` (${this.unit()})` : ''));
  readonly minText = computed(() => this.minLabel() ?? this.fmt(this.min()) + (this.unit() ? ` ${this.unit()}` : ''));
  readonly maxText = computed(() => this.maxLabel() ?? this.fmt(this.max()) + (this.unit() ? ` ${this.unit()}` : ''));

  fmt(x: number): string {
    const f = this.format();
    return f ? f(x) : Number(x).toLocaleString('es-ES');
  }

  private set(x: number): void {
    const step = this.step();
    const min = this.min();
    const clamped = Math.min(this.max(), Math.max(min, Math.round((x - min) / step) * step + min));
    this.value.set(clamped);
  }

  onRange(event: Event): void {
    this.set(Number((event.target as HTMLInputElement).value));
  }

  onDraft(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  commit(): void {
    const d = this.draft();
    if (d == null) return;
    const n = parseFloat(String(d).replace(/\./g, '').replace(',', '.'));
    if (!isNaN(n)) this.set(n);
    this.draft.set(null);
  }

  onEnter(event: Event): void {
    event.preventDefault();
    this.commit();
  }
}
