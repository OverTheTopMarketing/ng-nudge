import { Rule } from './types';
import { Debt } from '../debt';
import { Config } from '../config/config';

export declare class HasDebtRule implements Rule {
  static name: string;

  constructor(debt: Debt, config: Config);
}
