import { Policy } from './types';
import { Codebase } from '../codebase';
import { Debt } from '../debt';
import { Config } from '../config/config';

export declare class HasDebt implements Policy<Codebase> {
  constructor(debt: Debt, config: Config);
}
