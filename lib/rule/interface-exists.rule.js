import { Violation } from '../violation.js';

/**
 * Rule: Component must have an interface file.
 */
export class InterfaceExists {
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
    if (!this.#artifact.interface.exists) {
      return [new Violation(this.#artifact.name, 'interface file missing')];
    }
    return [];
  }
}
