import { Violation } from './violation';

export interface ConsoleOutputOptions {
  showWarnings?: boolean;
  verbosity?: 'normal' | 'quiet' | 'silent';
}

export declare class ConsoleOutput {
  constructor(options?: ConsoleOutputOptions);

  add(violation: Violation): void;
  pass(artifactName: string): void;
  payoff(artifactName: string, ruleName: string): void;
  debtInstruction(): void;
  debtUpdated(path: string, count: number): void;
  finish(): void;
}
