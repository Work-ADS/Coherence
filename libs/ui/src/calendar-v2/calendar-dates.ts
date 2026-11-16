/** Local-date helpers shared by Calendar v2 and DateRange v2 (no time zones, no time of day). */
export const calDay = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const calAdd = (d: Date, n: number): Date => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const calAddMonths = (d: Date, n: number): Date => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
};
export const calSame = (a: Date | null | undefined, b: Date | null | undefined): boolean =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
export const calKey = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const calMonthStart = (d: Date): Date => new Date(d.getFullYear(), d.getMonth(), 1);
