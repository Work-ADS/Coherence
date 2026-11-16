import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';

/**
 * The dashed guide that holds the fields a choice opens. Use it straight under
 * a Select, SegmentedControl or RadioGroup when the chosen option asks for more
 * fields; Switch draws its own reveal through it (`#reveal`), so both draw the
 * identical line.
 *
 * Open: the content shows under one dashed hairline, `inset` from the
 * field's left edge. Closed: nothing renders, so focus never lands in hidden
 * fields. A FieldReveal inside an open one stays under the OUTER line: no
 * second line, no second indent, and its own `inset` is ignored.
 *
 * Place it right after the control in the same column wrapper with no gap: it
 * brings its own `--space-xs` from the control.
 */
@Component({
  selector: 'afi-field-reveal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './field-reveal.component.html',
  styleUrls: ['./field-reveal.component.scss'],
  host: {
    class: 'afi-field-reveal',
    '[class.afi-field-reveal--nested]': 'nested()',
    '[hidden]': '!open()',
    '[attr.role]': 'open() ? "group" : null',
    '[attr.aria-label]': 'open() ? label() : null',
    '[style.--afi-reveal-x]': 'insetValue()',
  },
})
export class FieldRevealComponent {
  readonly open = input(false);
  /** Names the group for assistive technology. */
  readonly label = input<string | null>(null);
  /**
   * The guide's centre measured from the field's left edge. A number is a pixel length; a
   * string is any CSS length. Default: the control's inner text inset, so the
   * line drops from where the value starts in an Input, Select or Segmented.
   * Under a RadioGroup pass 9 (centre of the radio ring).
   */
  readonly inset = input<number | string | null>(null);

  /** True inside another open reveal: the outer line and indent carry the content. */
  protected readonly nested = signal(false);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => this.nested.set(!!host.parentElement?.closest('afi-field-reveal')));
  }

  protected readonly insetValue = computed<string | null>(() => {
    const x = this.inset();
    if (x === null) return null;
    return typeof x === 'number' ? `${x}px` : x;
  });
}
