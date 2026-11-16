import { computed, effect, signal, untracked, type ElementRef, type Signal } from '@angular/core';

import { closeWithMotion, openWithMotion, type CloseMotionKind } from './motion-v2';

export interface PresenceV2Options {
  kind?: CloseMotionKind;
  /** Elements that leave together with the main node. */
  also?: (ElementRef<HTMLElement> | null | undefined)[];
}

export interface PresenceV2 {
  /** Render the node while true: open, or still playing its exit. */
  readonly mounted: Signal<boolean>;
  /** True while the exit plays. */
  readonly closing: Signal<boolean>;
}

/**
 * Angular counterpart of the DS `usePresence` hook: keeps a node mounted until
 * its exit has played. Call from an injection context (constructor / field
 * initialiser). Render the node `@if (presence.mounted())`; `ref` resolves to
 * the node (e.g. a `viewChild`).
 *
 * Reopening while the exit runs reverses it from where it is (`openWithMotion`).
 */
export function presenceV2(
  open: Signal<boolean>,
  ref: () => ElementRef<HTMLElement> | HTMLElement | undefined,
  opts: PresenceV2Options = {},
): PresenceV2 {
  const mountedState = signal(open());
  const closing = signal(false);
  const el = () => {
    const r = ref();
    return r instanceof HTMLElement ? r : r?.nativeElement;
  };
  let first = true;

  effect(() => {
    const isOpen = open();
    untracked(() => {
      if (first) {
        first = false;
        return;
      }
      if (isOpen) {
        closing.set(false);
        if (!mountedState()) mountedState.set(true);
        else openWithMotion(el());
        return;
      }
      if (!mountedState()) return;
      closing.set(true);
      closeWithMotion(el(), {
        kind: opts.kind,
        also: opts.also?.map((r) => r?.nativeElement),
        onDone: () => {
          mountedState.set(false);
          closing.set(false);
        },
      });
    });
  });

  return {
    mounted: computed(() => open() || mountedState()),
    closing: closing.asReadonly(),
  };
}
