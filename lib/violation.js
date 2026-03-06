import { Severity } from './severity.js';

export class Violation {
    #subject;
    #message;
    #severity;
    #rule;

    constructor(subject, message, severity = Severity.Error, rule = undefined) {
    this.#subject = subject;
    this.#message = message;
    this.#severity = severity;
    this.#rule = rule;
  }

  get subject() { return this.#subject; }
  get message() { return this.#message; }
  get severity() { return this.#severity; }
  get rule() { return this.#rule; }
  get ruleName() { return this.#rule?.constructor.name; }
  get causesFailure() { return this.#severity.causesFailure; }
}
