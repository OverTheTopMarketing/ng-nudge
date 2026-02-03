import { Violation } from '../violation.js';
import { Severity } from '../severity.js';

/**
 * Rule: Component should use .css instead of .scss.
 */
export class PreferCssOverScss {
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
    if (this.#artifact.hasScss) {
      return [new Violation(
        this.#artifact.name,
        'prefer .css over .scss',
        Severity.Warning
      )];
    }
    return [];
  }
}
