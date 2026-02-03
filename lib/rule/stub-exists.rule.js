import { Violation } from '../violation.js';

export class StubExists {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    if (!this.#artifact.stub.exists) {
      return [new Violation(this.#artifact.name, 'stub file missing')];
    }
    return [];
  }
}
