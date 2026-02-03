import { Violation } from '../violation.js';

export class SpecExists {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    if (!this.#artifact.hasSpec) {
      return [new Violation(this.#artifact.name, 'spec file missing')];
    }
    return [];
  }
}
