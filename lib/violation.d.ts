import { Severity, ErrorSeverity, WarningSeverity } from './severity.js';

export declare class Violation {
  constructor(
    componentName: string,
    message: string,
    severity?: ErrorSeverity | WarningSeverity
  );

  get componentName(): string;
  get message(): string;
  get severity(): ErrorSeverity | WarningSeverity;
  get causesFailure(): boolean;
}
