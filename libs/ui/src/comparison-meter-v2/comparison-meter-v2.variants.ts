export interface ComparisonMeterV2Row {
  label: string;
  /** Figure as displayed (already formatted). */
  value: string;
  unit?: string;
  /** Number that drives the bar; both rows share one scale. */
  amount: number;
}
