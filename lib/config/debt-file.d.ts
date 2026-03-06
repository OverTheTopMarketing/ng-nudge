import { Debt, DebtEntry } from '../debt';
import { Config } from './config';
import { Policy } from '../policy/types';
import { Codebase } from '../codebase';
import { Violation, ViolationSubject } from '../violation';

export declare class DebtFile implements ViolationSubject {
  constructor(basePath: string, debt: Debt);

  static from(configDir: string): DebtFile;

  get entries(): DebtEntry[];
  get size(): number;

  filter(violations: Violation[]): Violation[];
  staleEntries(violations: Violation[]): DebtEntry[];

  policy(config: Config): Policy<Codebase>;
  update(violations: Violation[]): Debt;
}
