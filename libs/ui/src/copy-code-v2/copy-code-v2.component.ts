import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, ViewEncapsulation, afterNextRender, inject, input, output, signal } from '@angular/core';

import { ButtonV2Component } from '../button-v2/button-v2.component';
import { copyCodeSwap } from './copy-code-swap';

/**
 * CopyCode — identity v2 (Afi Apps Design System → CopyCode).
 *
 * Reference code plus a ghost button that copies it with the Clipboard API. The
 * icon and label swap to a check and "Copiado" for 1.5 s (blur-in on the spring,
 * see `copyCodeSwap`) and a polite live region announces `copiedMessage`. The
 * button keeps its width so nothing jumps. Nothing animates under reduced motion.
 */
@Component({
  selector: 'afi-copy-code-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ButtonV2Component],
  templateUrl: './copy-code-v2.component.html',
  styleUrls: ['./copy-code-v2.component.scss'],
  host: { class: 'afi-copy-code-v2-host' },
})
export class CopyCodeV2Component {
  readonly code = input.required<string>();
  readonly label = input<string>('Código de referencia');
  readonly copyLabel = input<string>('Copiar');
  readonly copiedLabel = input<string>('Copiado');
  readonly copiedMessage = input<string>('Código copiado');

  /** Emits `true` when the code was copied, `false` when the clipboard refused. */
  readonly copiedChange = output<boolean>();

  protected readonly copied = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected copy(): void {
    const done = (ok: boolean): void => {
      if (!ok) {
        this.copiedChange.emit(false);
        return;
      }
      this.copied.set(true);
      afterNextRender(() => copyCodeSwap(this.host.nativeElement, true), { injector: this.injector });
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.copied.set(false);
        afterNextRender(() => copyCodeSwap(this.host.nativeElement, false), { injector: this.injector });
      }, 1500);
      this.copiedChange.emit(true);
    };
    try {
      navigator.clipboard.writeText(this.code()).then(
        () => done(true),
        () => done(false),
      );
    } catch {
      done(false);
    }
  }
}
