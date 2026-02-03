import { Violation } from '../violation.js';

export class StubMatchesComponent {
  /** @type {import('../component/index.js').Component} */
  #component;

  /**
   * @param {import('../component/index.js').Component} component
   */
  constructor(component) {
    this.#component = component;
  }

  /** @returns {Violation[]} */
  get violations() {
    const componentApi = this.#component.class.api;
    const stubApi = this.#component.stub.api;

    if (!componentApi || !stubApi) {
      return [];
    }

    /** @type {Violation[]} */
    const violations = [];

    for (const [name] of componentApi.inputs) {
      if (!stubApi.inputs.has(name)) {
        violations.push(new Violation(this.#component.name, `stub missing input '${name}'`));
      }
    }

    for (const [name] of componentApi.outputs) {
      if (!stubApi.outputs.has(name)) {
        violations.push(new Violation(this.#component.name, `stub missing output '${name}'`));
      }
    }

    return violations;
  }
}
