import { Violation } from '../violation.js';

export class StubMatchesComponent {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    const violations = [];
    const componentApi = this.#artifact.class.api;
    const stubApi = this.#artifact.stub.api;

    if (!componentApi || !stubApi) return [];

    for (const [name, type] of componentApi.inputs) {
      if (!stubApi.inputs.has(name)) {
        violations.push(new Violation(this.#artifact.name, `stub missing input: ${name}`));
      }
    }

    for (const [name, type] of componentApi.outputs) {
      if (!stubApi.outputs.has(name)) {
        violations.push(new Violation(this.#artifact.name, `stub missing output: ${name}`));
      }
    }

    return violations;
  }
}
