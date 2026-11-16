export interface SummaryListV2Row {
  label: string;
  value: string;
  /** Marks the closing total row (heavier, separated by a rule). */
  total?: boolean;
}
