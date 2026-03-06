import { Policy } from './types';
import { Codebase } from '../codebase';
import { DebtFile } from '../config/debt-file';
import { Config } from '../config/config';

export declare class HasDebt implements Policy<Codebase> {
  constructor(debtFile: DebtFile, config: Config);
}
