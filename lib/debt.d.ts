import { Violation } from './violation';

export interface DebtEntry {
  rule: string;
  artifact: string;
  comment: string;
}

export declare class Debt {
  constructor(entries: DebtEntry[]);

  static snapshot(violations: Violation[]): Debt;

  includes(violation: Violation): boolean;
  filter(violations: Violation[]): Violation[];
  staleEntries(violations: Violation[]): DebtEntry[];

  get entries(): DebtEntry[];
  get size(): number;

  sorted(): DebtEntry[];
}
