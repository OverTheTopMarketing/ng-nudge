import { Violation } from '../violation.js';

export class InterfaceExists {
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
    if (!this.#component.interface.exists) {
      return [new Violation(this.#component.name, 'interface file missing')];
    }
    return [];
  }
}
