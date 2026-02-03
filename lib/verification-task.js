import { Codebase } from './codebase.js';

export class VerificationTask {
  /** @type {Codebase} */
  #codebase;
  /** @type {import('./console-output.js').ConsoleOutput} */
  #output;
  /** @type {boolean} */
  #failOnWarnings;
  /** @type {import('./violation.js').Violation[]} */
  #violations = [];

  /**
   * @param {Codebase} codebase
   * @param {import('./console-output.js').ConsoleOutput} output
   * @param {{ failOnWarnings?: boolean }} [options]
   */
  constructor(codebase, output, { failOnWarnings = false } = {}) {
    this.#codebase = codebase;
    this.#output = output;
    this.#failOnWarnings = failOnWarnings;
  }

  async run() {
    const components = await this.#codebase.components();

    for (const component of components) {
      let componentApplies = false;
      
      for (const policy of this.#codebase.policies) {
        if (policy.applies(component)) {
          componentApplies = true;
          for (const violation of policy.violations(component)) {
            this.#violations.push(violation);
            this.#output.add(violation);
          }
        }
      }

      if (componentApplies) {
        this.#output.pass(component.name);
      }
    }

    this.#output.finish();
  }

  get exitCode() {
    if (this.#failOnWarnings) {
      return this.#violations.length > 0 ? 1 : 0;
    }
    return this.#violations.some(v => v.causesFailure) ? 1 : 0;
  }
}
