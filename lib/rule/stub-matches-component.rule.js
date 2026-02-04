import { Rule } from './rule.js';

export class StubMatchesComponent extends Rule {
  static name = 'stub-matches-component';

  check() {
    const violations = [];
    const componentApi = this.artifact.class.api;
    const stubApi = this.artifact.stub.api;

    if (!componentApi || !stubApi) return [];

    for (const [name, type] of componentApi.inputs) {
      if (!stubApi.inputs.has(name)) {
        violations.push(this.violation(`stub missing input: ${name}`));
      }
    }

    for (const [name, type] of componentApi.outputs) {
      if (!stubApi.outputs.has(name)) {
        violations.push(this.violation(`stub missing output: ${name}`));
      }
    }

    return violations;
  }
}
