import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, signal } from '@angular/core';

import { ButtonV2Component } from '../../button-v2/button-v2.component';
import { InputV2Component } from '../../input-v2/input-v2.component';
import { PopoverV2Component } from '../../popover-v2/popover-v2.component';

/**
 * RecoverPopover — pattern (Afi Apps Design System → Patterns → RecoverPopover).
 *
 * "Recuperar simulación anterior" (Sarevi): a secondary button that opens an
 * `afi-popover-v2` with the code field and a full-width Recuperar button (a
 * bottom sheet on phones). Enter recovers. `onRecover(code)` returns `true` (or
 * a promise of `true`) when the code is found; otherwise the field shows
 * `notFoundError`; an empty code shows `emptyError`. While `onRecover` runs the
 * button shows its spinner. Every text is an input (usted by default).
 */
@Component({
  selector: 'afi-recover-popover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component, InputV2Component, PopoverV2Component],
  templateUrl: './recover-popover.component.html',
  styleUrls: ['./recover-popover.component.scss'],
  host: { class: 'afi-recover-host' },
})
export class RecoverPopoverComponent {
  /** Returns true (or a promise of true) when the code is found. */
  readonly onRecover = input<(code: string) => boolean | Promise<boolean>>(() => false);
  readonly triggerLabel = input<string>('Recuperar simulación');
  readonly label = input<string>('Introduzca su código de simulación');
  readonly placeholder = input<string>('b8TpBXx3');
  readonly help = input<string>('Lo encontrará en el informe que descargó.');
  readonly emptyError = input<string>('Introduzca el código.');
  readonly notFoundError = input<string>('No encontramos esa simulación. Revise el código.');
  readonly submitLabel = input<string>('Recuperar');
  readonly size = input<'sm' | 'md'>('sm');

  protected readonly open = signal(false);
  protected readonly code = signal('');
  protected readonly error = signal('');
  protected readonly busy = signal(false);

  protected setOpen(value: boolean): void {
    this.open.set(value);
    if (!value) this.error.set('');
  }

  protected setCode(value: string): void {
    this.code.set(value);
    if (this.error()) this.error.set('');
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      void this.go();
    }
  }

  protected async go(): Promise<void> {
    const code = this.code().trim();
    if (!code) {
      this.error.set(this.emptyError());
      return;
    }
    this.busy.set(true);
    let ok = false;
    try {
      ok = await this.onRecover()(code);
    } catch {
      ok = false;
    }
    this.busy.set(false);
    if (ok) {
      this.open.set(false);
      this.code.set('');
      this.error.set('');
    } else {
      this.error.set(this.notFoundError());
    }
  }
}
