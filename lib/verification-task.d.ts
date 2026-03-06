import { Codebase } from './codebase';
import { ConsoleOutput } from './console-output';
import { DebtFile } from './config/debt-file';

export interface VerificationTaskOptions {
  failOnWarnings?: boolean;
  debtFile?: DebtFile;
}

export interface RunOptions {
  updateDebt?: boolean;
}

export declare class VerificationTask {
  constructor(codebase: Codebase, output: ConsoleOutput, options?: VerificationTaskOptions);

  run(options?: RunOptions): Promise<void>;
  get exitCode(): number;
}
