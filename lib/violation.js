import { Severity } from './severity.js';

export class Violation {
    #componentName;
    #message;
    #severity;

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
