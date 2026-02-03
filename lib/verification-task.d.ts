import { Codebase } from './codebase';
import { ConsoleOutput } from './console-output';
import { Violation } from './violation';

export interface VerificationTaskOptions {
  failOnWarnings?: boolean;
}

export declare class VerificationTask {
  constructor(codebase: Codebase, output: ConsoleOutput, options?: VerificationTaskOptions);

  run(): Promise<void>;
  get exitCode(): number;
}
