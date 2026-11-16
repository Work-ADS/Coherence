import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, computed, inject, input, output, signal } from '@angular/core';

import { ButtonV2Component } from '../../button-v2/button-v2.component';
import { CardV2Component } from '../../card-v2/card-v2.component';
import { InputV2Component } from '../../input-v2/input-v2.component';
import { LinkV2Component } from '../../link-v2/link-v2.component';

export interface CustomMeasure {
  name: string;
  /** The cost as a number (the field accepts "1.250,50"). */
  cost: number;
}

/**
 * CustomMeasureForm — pattern (Afi Apps Design System → Patterns → CustomMeasureForm).
 *
 * "Añadir medida personalizada" (Sarevi): name and cost side by side, a Cancelar
 * link and a Guardar button. Enter saves, Esc cancels (the hint shows on wide
 * screens with a keyboard). Validates on save: a name and a cost above 0.
 * `saved` carries `{ name, cost }`. Opens on the spring. Every text is an input
 * (usted by default). `autoFocus` (off by default) puts the cursor in the name field when the form appears: set it when the user opened the form.
 */
@Component({
  selector: 'afi-custom-measure-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component, CardV2Component, InputV2Component, LinkV2Component],
  templateUrl: './custom-measure-form.component.html',
  styleUrls: ['./custom-measure-form.component.scss'],
  host: { class: 'afi-custom-measure-host' },
})
export class CustomMeasureFormComponent {
  readonly nameLabel = input<string>('Nombre de la medida');
  readonly costLabel = input<string>('Coste');
  readonly namePlaceholder = input<string>('Por ejemplo, toldos');
  readonly unit = input<string>('€');
  readonly saveLabel = input<string>('Guardar medida');
  readonly cancelLabel = input<string>('Cancelar');
  readonly nameError = input<string>('Indique un nombre para la medida.');
  readonly costError = input<string>('Indique un coste mayor que 0.');
  /** Focus the name field after the first render. Only for a form the user just opened. */
  readonly autoFocus = input<boolean>(false);
  readonly hint = input<string | null>('Intro para guardar · Esc para cancelar');

  readonly saved = output<CustomMeasure>();
  readonly cancelled = output<void>();

  protected readonly name = signal('');
  protected readonly cost = signal('');
  private readonly tried = signal(false);

  private readonly costNumber = computed(() => parseFloat(this.cost().replace(/\./g, '').replace(',', '.')));
  protected readonly nameErr = computed(() => (this.tried() && !this.name().trim() ? this.nameError() : null));
  protected readonly costErr = computed(() => (this.tried() && !(this.costNumber() > 0) ? this.costError() : null));

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    afterNextRender(() => {
      if (this.autoFocus()) host.nativeElement.querySelector('input')?.focus({ preventScroll: true });
    });
  }

  save(): void {
    this.tried.set(true);
    const name = this.name().trim();
    const cost = this.costNumber();
    if (name && cost > 0) this.saved.emit({ name, cost });
  }

  onKey(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.save();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.cancelled.emit();
    }
  }
}
