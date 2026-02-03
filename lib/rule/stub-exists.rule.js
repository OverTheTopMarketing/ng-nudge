import { Violation } from '../violation.js';

export class StubExists {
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
    if (!this.#component.stub.exists) {
      return [new Violation(this.#component.name, 'stub file missing')];
    }
    return [];
  }
}
