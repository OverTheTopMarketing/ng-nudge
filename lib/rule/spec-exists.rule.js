import { Violation } from '../violation.js';

/**
 * Rule: Artifact must have a spec file.
 */
export class SpecExists {
  /** @type {import('../artifact/artifact.js').Artifact} */
  #artifact;

  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   */
  constructor(artifact) {
    this.#artifact = artifact;
  }

  /** @returns {Violation[]} */
  get violations() {
    if (!this.#artifact.hasSpec) {
      return [new Violation(this.#artifact.name, 'spec file missing')];
    }
    return [];
  }
}
