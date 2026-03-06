import { Severity, ErrorSeverity, WarningSeverity } from './severity.js';
import { Rule } from './rule/types';

export interface ViolationSubject {
  readonly name: string;
  readonly basePath: string;
}

export declare class Violation {
  constructor(
    subject: ViolationSubject,
    message: string,
    severity?: ErrorSeverity | WarningSeverity,
    rule?: Rule
  );

  get subject(): ViolationSubject;
  get message(): string;
  get severity(): ErrorSeverity | WarningSeverity;
  get rule(): Rule | undefined;
  get ruleName(): string | undefined;
  get causesFailure(): boolean;
}
