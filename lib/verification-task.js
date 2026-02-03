import { Codebase } from './codebase.js';

export class VerificationTask {
    #codebase;
    #output;
    #failOnWarnings;
    #violations = [];

    constructor(codebase, output, { failOnWarnings = false } = {}) {
    this.#codebase = codebase;
    this.#output = output;
    this.#failOnWarnings = failOnWarnings;
  }

  async run() {
    const artifacts = await this.#codebase.artifacts();

    for (const artifact of artifacts) {
      let artifactApplies = false;
      
      for (const policy of this.#codebase.policies) {
        if (policy.applies(artifact)) {
          artifactApplies = true;
          for (const violation of policy.violations(artifact)) {
            this.#violations.push(violation);
            this.#output.add(violation);
          }
        }
      }

      if (artifactApplies) {
        this.#output.pass(artifact.name);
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
