export declare class ErrorSeverity {
  get symbol(): '✗';
  get log(): typeof console.log;
  get causesFailure(): true;
}

export declare class WarningSeverity {
  get symbol(): '⚠';
  get log(): typeof console.warn;
  get causesFailure(): false;
}

export declare const Severity: {
  readonly Error: ErrorSeverity;
  readonly Warning: WarningSeverity;
};
