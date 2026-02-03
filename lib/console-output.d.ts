import { Violation } from './violation';

export interface ConsoleOutputOptions {
  showWarnings?: boolean;
  verbosity?: 'normal' | 'quiet' | 'silent';
}

export declare class ConsoleOutput {
  constructor(options?: ConsoleOutputOptions);

  add(violation: Violation): void;
  pass(artifactName: string): void;
  finish(): void;
}
