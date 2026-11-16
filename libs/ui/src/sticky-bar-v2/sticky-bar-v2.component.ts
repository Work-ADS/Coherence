import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

/**
 * StickyBar — identity v2 (foundations-modern).
 *
 * A bar that sticks under the app header (`top` defaults to
 * `--hdr-h + --sh-h`, published by `appBarsOffset` / `observeAppBars` from
 * `motion-v2`) and gets a shadow + glass surface only while it is stuck (a
 * sentinel + IntersectionObserver sets the `--stuck` modifier). `stuckChange`
 * lets a page swap content when it sticks. The host is `display: contents` so
 * `position: sticky` resolves against the page's own container.
 */
@Component({
  selector: 'afi-sticky-bar-v2',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sticky-bar-v2.component.html',
  styleUrls: ['./sticky-bar-v2.component.scss'],
})
export class StickyBarV2Component {
  /** Any CSS length; overrides the default offset under the app bars. */
  readonly top = input<string | null>(null);

  readonly stuckChange = output<boolean>();

  readonly stuck = signal(false);

  private readonly sentinel = viewChild.required<ElementRef<HTMLElement>>('sentinel');
  private io: IntersectionObserver | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.io?.disconnect());

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const offset = this.top() ?? 'calc(var(--hdr-h, calc(var(--dimension-1) * 0)) + var(--sh-h, calc(var(--dimension-1) * 0)))';
      let px = 0;
      try {
        const probe = document.createElement('div');
        probe.style.position = 'absolute';
        probe.style.height = offset;
        document.body.appendChild(probe);
        px = probe.offsetHeight;
        probe.remove();
      } catch {
        /* measure failed — observe from the viewport top */
      }
      this.io = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;
          const v = !entry.isIntersecting && entry.boundingClientRect.top < px + 1;
          if (v !== this.stuck()) {
            this.stuck.set(v);
            this.stuckChange.emit(v);
          }
        },
        { rootMargin: [-(px + 1), 0, 0, 0].map((n) => `${n}px`).join(' '), threshold: 0 },
      );
      this.io.observe(this.sentinel().nativeElement);
    });
  }
}
