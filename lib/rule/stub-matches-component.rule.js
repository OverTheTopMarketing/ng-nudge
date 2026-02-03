import { Violation } from '../violation.js';

/**
 * Rule: Component stub must match the component's API.
 */
export class StubMatchesComponent {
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
    const componentApi = this.#artifact.class.api;
    const stubApi = this.#artifact.stub.api;

    if (!componentApi || !stubApi) {
      return [];
    }

    /** @type {Violation[]} */
    const violations = [];

    for (const [name] of componentApi.inputs) {
      if (!stubApi.inputs.has(name)) {
        violations.push(new Violation(this.#artifact.name, `stub missing input '${name}'`));
      }
    }

    for (const [name] of componentApi.outputs) {
      if (!stubApi.outputs.has(name)) {
        violations.push(new Violation(this.#artifact.name, `stub missing output '${name}'`));
      }
    }

    return violations;
  }
}
