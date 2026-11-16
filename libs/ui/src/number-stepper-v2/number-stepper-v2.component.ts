import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, input, model, signal, untracked } from '@angular/core';

const HOLD_DELAY = 400;
const HOLD_EVERY = 80;
let uid = 0;

const parse = (t: string): number | null => {
  const n = parseFloat(String(t).replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};
const decimals = (n: number): number => {
  const s = String(n);
  const i = s.indexOf('.');
  return i < 0 ? 0 : s.length - i - 1;
};

/**
 * NumberStepper — identity v2 (Afi Apps Design System → NumberStepper, `afi-numstep`).
 *
 * Number field with a stacked up/down chevron column to its right (Laboral Kutxa
 * pattern, with hold-to-repeat). The input is a `role="spinbutton"`.
 * Keyboard: ArrowUp/Down step (Shift ×10), PageUp/PageDown ×10, Home/End jump to
 * min/max, Enter commits. The chevron buttons are out of the tab order; hold one:
 * first repeat after 400 ms, then every 80 ms. Typing out of range is clamped on
 * blur or Enter. Reduced motion removes the hover/press transitions.
 * `value` is two-way (`[(value)]`).
 */
@Component({
  selector: 'afi-number-stepper-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './number-stepper-v2.component.html',
  styleUrls: ['./number-stepper-v2.component.scss'],
})
export class NumberStepperV2Component {
  readonly label = input<string | null>(null);
  readonly value = model<number | null>(null);
  readonly min = input<number>(-Infinity);
  readonly max = input<number>(Infinity);
  readonly step = input<number>(1);
  readonly unit = input<string | null>(null);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly required = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly incrementLabel = input<string>('Aumentar');
  readonly decrementLabel = input<string>('Disminuir');
  readonly ariaLabel = input<string | null>(null);

  protected readonly inputId = `afi-number-stepper-v2-${++uid}`;
  protected readonly txt = signal('');
  private hold: { t: ReturnType<typeof setTimeout> | null; i: ReturnType<typeof setInterval> | null } = { t: null, i: null };

  protected readonly atMax = computed(() => this.value() != null && this.value()! >= this.max());
  protected readonly atMin = computed(() => this.value() != null && this.value()! <= this.min());
  protected readonly inactive = computed(() => this.disabled() || this.readonly());
  protected readonly fieldClasses = computed(() => {
    const parts = ['afi-number-stepper-v2__field'];
    if (this.error()) parts.push('afi-number-stepper-v2__field--error');
    if (this.disabled()) parts.push('afi-number-stepper-v2__field--disabled');
    if (this.readonly()) parts.push('afi-number-stepper-v2__field--readonly');
    return parts.join(' ');
  });
  protected readonly inputMode = computed(() => (decimals(this.step()) ? 'decimal' : 'numeric'));
  protected readonly valueText = computed(() => (this.value() == null ? null : this.unit() ? `${this.value()} ${this.unit()}` : null));
  protected readonly lo = computed(() => (Number.isFinite(this.min()) ? this.min() : null));
  protected readonly hi = computed(() => (Number.isFinite(this.max()) ? this.max() : null));

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopHold());
    // Keep the text in step with the model unless the user is mid-edit on the same number.
    effect(() => {
      const v = this.value();
      untracked(() => {
        if (parse(this.txt()) !== v) this.txt.set(v == null ? '' : String(v));
      });
    });
  }

  private commit(n: number): number {
    const prec = Math.max(decimals(this.step()), decimals(n));
    const v = Number(Math.min(this.max(), Math.max(this.min(), n)).toFixed(Math.min(prec, 8)));
    this.txt.set(String(v));
    if (v !== this.value()) this.value.set(v);
    return v;
  }
  private bump(dir: 1 | -1, mult: number): void {
    const base = parse(this.txt()) ?? this.value() ?? Math.min(this.max(), Math.max(this.min(), 0));
    this.commit(base + dir * this.step() * mult);
  }
  private stopHold(): void {
    if (this.hold.t) clearTimeout(this.hold.t);
    if (this.hold.i) clearInterval(this.hold.i);
    this.hold.t = this.hold.i = null;
  }

  protected startHold(dir: 1 | -1, e: PointerEvent): void {
    if (this.inactive() || (e.button != null && e.button !== 0)) return;
    e.preventDefault();
    this.stopHold();
    this.bump(dir, 1);
    this.hold.t = setTimeout(() => {
      this.hold.i = setInterval(() => this.bump(dir, 1), HOLD_EVERY);
    }, HOLD_DELAY);
    const stop = (): void => this.stopHold();
    window.addEventListener('pointerup', stop, { once: true });
    window.addEventListener('pointercancel', stop, { once: true });
  }
  /** Keyboard / assistive activation of a chevron (detail 0 = no pointer). */
  protected clickBtn(dir: 1 | -1, e: MouseEvent): void {
    if (e.detail === 0) this.bump(dir, 1);
  }

  protected onKeydown(e: KeyboardEvent): void {
    if (this.inactive()) return;
    const k = e.key;
    if (k === 'ArrowUp' || k === 'ArrowDown') {
      e.preventDefault();
      this.bump(k === 'ArrowUp' ? 1 : -1, e.shiftKey ? 10 : 1);
    } else if (k === 'PageUp' || k === 'PageDown') {
      e.preventDefault();
      this.bump(k === 'PageUp' ? 1 : -1, 10);
    } else if (k === 'Home' && Number.isFinite(this.min())) {
      e.preventDefault();
      this.commit(this.min());
    } else if (k === 'End' && Number.isFinite(this.max())) {
      e.preventDefault();
      this.commit(this.max());
    } else if (k === 'Enter') {
      const n = parse(this.txt());
      if (n != null) this.commit(n);
    }
  }

  protected onInput(e: Event): void {
    const raw = (e.target as HTMLInputElement).value.replace(',', '.').replace(this.min() < 0 ? /[^\d.-]/g : /[^\d.]/g, '');
    this.txt.set(raw);
    const n = parse(raw);
    if (n != null && n >= this.min() && n <= this.max()) {
      if (n !== this.value()) this.value.set(n);
    }
  }
  protected onBlur(): void {
    const n = parse(this.txt());
    if (n != null) this.commit(n);
    else this.txt.set(this.value() == null ? '' : String(this.value()));
  }
}
