import { Violation } from '../violation.js';
import { Severity } from '../severity.js';

export class PreferCssOverScss {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    if (this.#artifact.hasScss && !this.#artifact.hasCss) {
      return [new Violation(
        this.#artifact.name,
        'uses SCSS instead of CSS',
        Severity.Warning
      )];
    }
    return [];
  }
}
