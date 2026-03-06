import { Severity, ErrorSeverity, WarningSeverity } from './severity.js';
import { Rule } from './rule/types';

export declare class Violation {
  constructor(
    componentName: string,
    message: string,
    severity?: ErrorSeverity | WarningSeverity,
    rule?: Rule
  );

  get componentName(): string;
  get message(): string;
  get severity(): ErrorSeverity | WarningSeverity;
  get rule(): Rule | undefined;
  get ruleName(): string | undefined;
  get causesFailure(): boolean;
}
