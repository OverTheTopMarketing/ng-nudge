import { Debt } from '../debt';
import { Config } from './config';
import { Policy } from '../policy/types';
import { Codebase } from '../codebase';
import { Violation } from '../violation';

export declare class DebtFile {
  constructor(path: string, debt: Debt);

  static from(configDir: string): DebtFile;

  get debt(): Debt;
  get path(): string;

  policy(config: Config): Policy<Codebase>;
  update(violations: Violation[]): Debt;
}
