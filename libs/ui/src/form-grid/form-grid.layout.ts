// Layout behaviour the CSS grid cannot express: label and control alignment
// across a row, switch and button centring, the trailing slot, and the column
// lines of a grid inside a reveal. Attached by `afi-form-grid` to its grid
// element; every write is guarded so the observers settle.

const GRID = '.afi-form-grid';
const REVEAL = '.afi-field-reveal';
/** The label of a top-level field: the shared field label, or a ValueField's. */
const LABELS = 'afi-field-label, .afi-value-field__label';
/** Non-field controls aligned to the control row. */
const CONTROLS = '[data-afi-control], afi-button, afi-icon-button';
const TRAIL = 'afi-icon-button, afi-form-grid-item[data-trailing], afi-form-grid-item:has(> afi-icon-button:only-child)';
const WRAP = 'data-afi-form-grid-wrap';
const TRAIL_ATTR = 'data-afi-form-grid-trail';
/** Below this width a revealed grid is one-up, whatever the outer grid does. */
const NESTED_MIN = 300;
const TRACKS_EVENT = 'afi-form-grid-tracks';

const gridOf = (item: Element): Element | null | undefined =>
  item.parentElement?.closest(GRID);

/** Grid items: direct children, looking through display:contents wrappers. */
function gridItems(el: Element): HTMLElement[] {
  return Array.from(el.children).flatMap((c) =>
    getComputedStyle(c).display === 'contents' ? gridItems(c) : [c as HTMLElement],
  );
}

/** Revealed fields (Switch or FieldReveal) belong to their control, not to the grid row. */
const inReveal = (item: Element, el: Element): boolean => {
  const r = el.closest(REVEAL);
  return !!r && item.contains(r);
};

const labelOf = (item: HTMLElement): HTMLElement | null => {
  const el = item.querySelector<HTMLElement>(LABELS);
  if (!el || el.closest(GRID) !== gridOf(item) || inReveal(item, el)) return null;
  return el;
};

/** A top-level Switch in the item: its switch row (track and label). */
const switchOf = (item: HTMLElement): HTMLElement | null => {
  const el = item.querySelector<HTMLElement>('.afi-switch');
  if (!el || el.closest(GRID) !== gridOf(item) || inReveal(item, el)) return null;
  return el;
};

/** The item itself or a control reached through single-child wrappers, so a button inside a field is never picked. */
const controlOf = (item: HTMLElement): HTMLElement | null => {
  const el = item.matches(CONTROLS) ? item : item.querySelector<HTMLElement>(CONTROLS);
  if (!el) return null;
  for (let p: HTMLElement = el; p !== item; p = p.parentElement as HTMLElement) {
    if (!p.parentElement || p.parentElement.children.length !== 1) return null;
  }
  return el;
};

interface Entry {
  item: HTMLElement;
  top: number;
  h: number;
  lab?: HTMLElement;
  sw?: HTMLElement;
  ctl?: HTMLElement;
  pad?: number;
  gap?: number;
  ch?: number;
  mt?: number;
  off?: number;
}

function alignLabels(grid: HTMLElement): () => void {
  const run = (): void => {
    const items = gridItems(grid).filter((c) => c.getClientRects().length);
    if (grid.hasAttribute('data-trailing')) {
      items.forEach((c) => {
        c.removeAttribute(WRAP);
        c.toggleAttribute(TRAIL_ATTR, c.matches(TRAIL));
      });
      const cs = getComputedStyle(grid);
      const tr = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((n) => n > 0);
      const gap = parseFloat(cs.columnGap) || 0;
      const slot =
        grid.getBoundingClientRect().left +
        (parseFloat(cs.borderLeftWidth) || 0) +
        (parseFloat(cs.paddingLeft) || 0) +
        tr.slice(0, -1).reduce((a, t) => a + t + gap, 0);
      items.forEach((c) => {
        if (!c.matches(TRAIL) && c.getBoundingClientRect().left >= slot - 1) c.setAttribute(WRAP, '');
      });
    }

    const entries: Entry[] = [];
    for (const item of items) {
      const ir = item.getBoundingClientRect();
      const top = Math.round(ir.top);
      const lab = labelOf(item);
      if (lab) {
        const pad = parseFloat(lab.style.paddingTop) || 0;
        const lr = lab.getBoundingClientRect();
        // The control is the box after the label.
        const ctrl = lab.nextElementSibling;
        const cr = ctrl?.getBoundingClientRect();
        // The label's own bottom margin sits between label and control.
        entries.push({ item, lab, top, h: lr.height - pad, pad, gap: cr ? cr.top - lr.bottom : 0, ch: cr ? cr.height : 0 });
        continue;
      }
      const sw = switchOf(item);
      if (sw) {
        const pad = parseFloat(sw.style.paddingTop) || 0;
        entries.push({ item, sw, top, h: sw.getBoundingClientRect().height - pad, pad });
        continue;
      }
      const ctl = controlOf(item);
      if (ctl) {
        const mt = parseFloat(ctl.style.marginTop) || 0;
        const cr = ctl.getBoundingClientRect();
        const base = ir.top - (ctl === item ? mt : 0);
        entries.push({ item, ctl, top: Math.round(base), h: cr.height, mt, off: cr.top - mt - base });
      }
    }

    const rows = new Map<number, Entry[]>();
    entries.forEach((e) => rows.set(e.top, [...(rows.get(e.top) ?? []), e]));
    const setPad = (el: HTMLElement, cur: number, want: number): void => {
      if (Math.abs(want - cur) > 0.1) el.style.paddingTop = want > 0.1 ? `${want}px` : '';
    };
    rows.forEach((row) => {
      const fields = row.filter((e) => e.lab);
      const switches = row.filter((e) => e.sw);
      const ctls = row.filter((e) => e.ctl);
      const max = fields.length ? Math.max(...fields.map((e) => e.h)) : 0;
      fields.forEach((e) =>
        setPad(e.lab as HTMLElement, e.pad ?? 0, fields.length > 1 ? Math.round((max - e.h) * 100) / 100 : 0),
      );
      // Centre of the input row, from the item's top, once labels are aligned.
      const ref = fields.find((e) => (e.ch ?? 0) > 0);
      const mid = ref ? max + (ref.gap ?? 0) + (ref.ch ?? 0) / 2 : null;
      switches.forEach((e) =>
        setPad(e.sw as HTMLElement, e.pad ?? 0, mid !== null ? Math.max(0, Math.round((mid - e.h / 2) * 100) / 100) : 0),
      );
      ctls.forEach((e) => {
        const want = mid !== null ? Math.max(0, Math.round((mid - e.h / 2 - (e.off ?? 0)) * 100) / 100) : 0;
        const ctl = e.ctl as HTMLElement;
        if (Math.abs(want - (e.mt ?? 0)) > 0.1) ctl.style.marginTop = want > 0.1 ? `${want}px` : '';
      });
    });
  };

  run();
  let raf = 0;
  const later = (): void => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(run);
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(later) : null;
  ro?.observe(grid);
  const mo = new MutationObserver(later);
  mo.observe(grid, { childList: true, subtree: true, characterData: true });
  return () => {
    cancelAnimationFrame(raf);
    ro?.disconnect();
    mo.disconnect();
  };
}

/**
 * A grid inside a reveal takes the outer grid's column lines: it reads the
 * resolved tracks and gap of the OUTERMOST grid (the first not inside a
 * reveal), finds where its own box starts and ends on them, and keeps every
 * track it overlaps, clipped to its box. Written as proportional fr tracks so
 * sub-pixel rounding can never overflow the reveal.
 */
function followOuterTracks(grid: HTMLElement): (() => void) | null {
  const hostOf = (el: Element): Element | null => {
    const r = el.closest(REVEAL);
    return r?.parentElement?.closest(GRID) ?? null;
  };
  const host = hostOf(grid);
  if (!host) return null;
  let root: Element = host;
  for (let up = hostOf(root); up; up = hostOf(up)) root = up;
  grid.setAttribute('data-nested', '');
  let raf = 0;
  let last = '';
  const run = (): void => {
    const cs = getComputedStyle(root);
    const tracks = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((n) => n > 0);
    const gap = parseFloat(cs.columnGap) || 0;
    const hr = root.getBoundingClientRect();
    const gr = grid.getBoundingClientRect();
    const d = gr.left - hr.left - (parseFloat(cs.borderLeftWidth) || 0) - (parseFloat(cs.paddingLeft) || 0);
    const w = gr.width;
    const cols: number[] = [];
    if (w >= NESTED_MIN) {
      let x = 0;
      tracks.forEach((t) => {
        const lo = Math.max(x, d);
        const hi = Math.min(x + t, d + w);
        if (hi - lo > 1) cols.push(Math.round((hi - lo) * 100) / 100);
        x += t + gap;
      });
    }
    const tpl = cols.length > 1 ? cols.map((c) => `minmax(0, ${c}fr)`).join(' ') : 'minmax(0, 1fr)';
    if (tpl === last) return;
    last = tpl;
    grid.style.gridTemplateColumns = tpl;
    grid.setAttribute('data-tracks', String(Math.max(1, cols.length)));
    grid.dispatchEvent(new Event(TRACKS_EVENT));
  };
  run();
  const later = (): void => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(run);
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(later) : null;
  ro?.observe(host);
  ro?.observe(grid);
  if (root !== host) ro?.observe(root);
  host.addEventListener(TRACKS_EVENT, later);
  return () => {
    cancelAnimationFrame(raf);
    ro?.disconnect();
    host.removeEventListener(TRACKS_EVENT, later);
    grid.removeAttribute('data-nested');
    grid.removeAttribute('data-tracks');
    grid.style.gridTemplateColumns = '';
  };
}

/** Attach the layout behaviour to a grid element. Returns the cleanup. */
export function attachFormGridLayout(grid: HTMLElement): () => void {
  const stopTracks = followOuterTracks(grid);
  const stopLabels = alignLabels(grid);
  return () => {
    stopTracks?.();
    stopLabels();
  };
}
