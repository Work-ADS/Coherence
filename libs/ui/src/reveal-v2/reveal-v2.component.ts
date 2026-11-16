import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, effect, inject, Injector, input, signal, untracked } from '@angular/core';

import { openWithMotion } from '../motion-v2';
import { foldOutV2, springInV2 } from './reveal-v2.motion';

type RevealHost = HTMLElement & { __afiClose?: unknown };

/**
 * Reveal — identity v2 (foundations-modern). DS: Reveal.
 *
 * Content that pushes the page. The height grows from 0 with blur and a drop on the
 * spring (`springInV2`, Web Animations); it FOLDS back on the exit tokens when `open`
 * goes false (`foldOutV2`), then the content is removed. `<afi-reveal-v2>` plays once
 * on creation; `[open]` opens and folds; toggling mid-fold reverses it smoothly.
 * Reduced motion: no animation, the content just appears and disappears.
 *
 * `lead` / `gap` (CSS px) cancel the flex/grid gap before the element on the way in /
 * out; `outset` keeps focus rings visible while it grows. The host is the animated box:
 * give it padding plus an equal negative margin if the content has effects outside its box.
 */
@Component({
  selector: 'afi-reveal-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './reveal-v2.component.html',
  styleUrls: ['./reveal-v2.component.scss'],
})
export class RevealV2Component {
  readonly open = input<boolean>(true);
  /** Play the entrance when the component is created (or the content re-mounts). */
  readonly play = input<boolean>(true);
  readonly lead = input<number>(0);
  readonly gap = input<number>(0);
  readonly outset = input<number>(0);

  protected readonly mounted = signal(true);
  private readonly host = inject<ElementRef<RevealHost>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private first = true;

  constructor() {
    effect(() => {
      const open = this.open();
      untracked(() => {
        if (this.first) {
          this.first = false;
          this.mounted.set(open);
          if (open && this.play()) this.enterAfterRender();
          return;
        }
        if (open) {
          if (!this.mounted()) {
            this.mounted.set(true);
            if (this.play()) this.enterAfterRender();
          } else if (this.host.__afiClose) {
            void openWithMotion(this.host);
          }
          return;
        }
        if (this.mounted()) void foldOutV2(this.host, { gap: this.gap(), onDone: () => this.mounted.set(false) });
      });
    });
  }

  /** The content must be in the DOM (it has a height) before the spring can start. */
  private enterAfterRender(): void {
    afterNextRender(() => springInV2(this.host, { lead: this.lead(), outset: this.outset() }), { injector: this.injector });
  }
}
