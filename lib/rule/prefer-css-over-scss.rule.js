import { Violation } from '../violation.js';
import { Severity } from '../severity.js';

export class PreferCssOverScss {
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
    if (this.#component.hasScss) {
      return [new Violation(
        this.#component.name,
        'prefer .css over .scss',
        Severity.Warning
      )];
    }
    return [];
  }
}
