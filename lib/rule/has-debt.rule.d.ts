import { Rule } from './types';
import { DebtFile } from '../config/debt-file';
import { Config } from '../config/config';

export declare class HasDebtRule implements Rule {
  static name: string;

  constructor(debtFile: DebtFile, config: Config);
}
