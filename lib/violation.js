import { Severity } from './severity.js';

export class Violation {
  /** @type {string} */
  #componentName;
  /** @type {string} */
  #message;
  /** @type {import('./severity.js').ErrorSeverity | import('./severity.js').WarningSeverity} */
  #severity;

  /**
   * @param {string} componentName
   * @param {string} message
   * @param {import('./severity.js').ErrorSeverity | import('./severity.js').WarningSeverity} [severity]
   */
  constructor(componentName, message, severity = Severity.Error) {
    this.#componentName = componentName;
    this.#message = message;
    this.#severity = severity;
  }

  get componentName() { return this.#componentName; }
  get message() { return this.#message; }
  get severity() { return this.#severity; }

  get causesFailure() { return this.#severity.causesFailure; }
}
