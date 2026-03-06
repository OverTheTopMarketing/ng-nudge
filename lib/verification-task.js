import { Codebase } from './codebase.js';

export class VerificationTask {
    #codebase;
    #output;
    #failOnWarnings;
    #debtFile;
    #violations = [];

    constructor(codebase, output, { failOnWarnings = false, debtFile = undefined } = {}) {
    this.#codebase = codebase;
    this.#output = output;
    this.#failOnWarnings = failOnWarnings;
    this.#debtFile = debtFile;
  }

  async run({ updateDebt = false } = {}) {
    await this.#checkArtifacts();
    this.#checkDebt();
    this.#report();
    if (updateDebt) this.#saveDebt();
    this.#output.finish();
  }

  get exitCode() {
    if (this.#hasStaleDebt) return 1;
    if (this.#failOnWarnings) return this.#unexcusedViolations.length > 0 ? 1 : 0;
    return this.#unexcusedViolations.some(v => v.causesFailure) ? 1 : 0;
  }

  get #hasStaleDebt() {
    if (!this.#debtFile) return false;
    return this.#debtFile.staleEntries(this.#violations).length > 0;
  }

  get #unexcusedViolations() {
    if (!this.#debtFile) return this.#violations;
    return this.#debtFile.filter(this.#violations);
  }

  async #checkArtifacts() {
    const artifacts = await this.#codebase.artifacts();

    for (const artifact of artifacts) {
      let artifactApplies = false;

      for (const policy of this.#codebase.policies) {
        if (policy.applies(artifact)) {
          artifactApplies = true;
          this.#collect(policy.violations(artifact));
        }
      }

      if (artifactApplies) {
        this.#output.pass(artifact.name);
      }
    }
  }

  #checkDebt() {
    if (!this.#debtFile) return;

    const stale = this.#debtFile.staleEntries(this.#violations);
    for (const entry of stale) {
      this.#output.payoff(entry.artifact, entry.rule);
    }

    const debtPolicy = this.#debtFile.policy(this.#codebase.config);
    if (debtPolicy.applies(this.#codebase)) {
      this.#collect(debtPolicy.violations(this.#codebase));
    }

    if (stale.length > 0) {
      this.#output.debtInstruction();
    }
  }

  #collect(violations) {
    this.#violations.push(...violations);
  }

  #report() {
    for (const violation of this.#unexcusedViolations) {
      this.#output.add(violation);
    }
  }

  #saveDebt() {
    if (!this.#debtFile) return;
    const updated = this.#debtFile.update(this.#violations);
    this.#output.debtUpdated(this.#debtFile.basePath, updated.size);
  }
}
