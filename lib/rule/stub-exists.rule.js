import { Violation } from '../violation.js';

/**
 * Rule: Component must have a stub file.
 */
export class StubExists {
  /** @type {import('../artifact/component.js').Component} */
  #artifact;

  /**
   * @param {import('../artifact/component.js').Component} artifact
   */
  constructor(artifact) {
    this.#artifact = artifact;
  }

  /** @returns {Violation[]} */
  get violations() {
    if (!this.#artifact.stub.exists) {
      return [new Violation(this.#artifact.name, 'stub file missing')];
    }
    return [];
  }
}
