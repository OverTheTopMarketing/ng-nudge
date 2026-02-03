export class ErrorSeverity {
  get symbol() { return '✗'; }
  get log() { return console.log; }
  get causesFailure() { return true; }
}

export class WarningSeverity {
  get symbol() { return '⚠'; }
  get log() { return console.warn; }
  get causesFailure() { return false; }
}

export const Severity = {
  Error: new ErrorSeverity(),
  Warning: new WarningSeverity(),
};
