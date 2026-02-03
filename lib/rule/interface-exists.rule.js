import { Violation } from '../violation.js';

export class InterfaceExists {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    if (!this.#artifact.interface.exists) {
      return [new Violation(this.#artifact.name, 'interface file missing')];
    }
    return [];
  }
}
