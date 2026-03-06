import { Severity } from './severity.js';

export class Violation {
    #componentName;
    #message;
    #severity;
    #rule;

    constructor(componentName, message, severity = Severity.Error, rule = undefined) {
    this.#componentName = componentName;
    this.#message = message;
    this.#severity = severity;
    this.#rule = rule;
  }

  get componentName() { return this.#componentName; }
  get message() { return this.#message; }
  get severity() { return this.#severity; }
  get rule() { return this.#rule; }
  get ruleName() { return this.#rule?.constructor.name; }

  get causesFailure() { return this.#severity.causesFailure; }
}
