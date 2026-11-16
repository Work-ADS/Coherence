import { afterNextRender, DestroyRef, ElementRef, inject, Injectable, signal } from '@angular/core';
import type { Signal } from '@angular/core';

/**
 * Side index of the workbench — the list of component titles on the group page
 * being shown, with a scroll-spy marking the one nearest the top.
 *
 * Provided by the shell. Each group page hands it the headings it renders
 * (`register`) and the shell's menu lists them under the current group, so the
 * index is built from the rendered titles rather than a hand-kept list.
 */
@Injectable()
export class WorkbenchIndexService {
  readonly sections = signal<string[]>([]);
  readonly activeSection = signal(0);

  private titles: readonly ElementRef<HTMLElement>[] = [];

  /**
   * Called from a group page's constructor (injection context): after the first
   * render, snapshots the titles and starts the scroll-spy; both end with the page.
   */
  register(groupTitles: Signal<readonly ElementRef<HTMLElement>[]>): void {
    const destroyRef = inject(DestroyRef);
    this.sections.set([]);
    this.activeSection.set(0);

    afterNextRender(() => {
      const groups = groupTitles();
      this.titles = groups;
      this.sections.set(groups.map((group) => group.nativeElement.textContent?.trim() ?? ''));

      // Highlight the group nearest the top of the viewport. The bottom rootMargin
      // biases the pick toward the upper third so the highlight flips as a
      // section's heading reaches the top, not its middle.
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting);
          if (visible.length === 0) return;
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
          );
          const index = groups.findIndex((group) => group.nativeElement === topmost.target);
          if (index >= 0) this.activeSection.set(index);
        },
        { rootMargin: '0px 0px -70% 0px', threshold: 0 },
      );
      groups.forEach((group) => observer.observe(group.nativeElement));
      destroyRef.onDestroy(() => {
        observer.disconnect();
        this.titles = [];
        this.sections.set([]);
      });
    });
  }

  scrollToSection(index: number): void {
    // ElementRef.scrollIntoView is the standard reach here (as in afi-tabs-v2);
    // smoothness is dropped when the user prefers reduced motion.
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.titles[index]?.nativeElement.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}
