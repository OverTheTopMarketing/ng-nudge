import { Rule } from './rule.js';

export class StubMatchesComponent extends Rule {
  static name = 'stub-matches-component';

  check() {
    const componentApi = this.artifact.class.api;
    const stubApi = this.artifact.stub.api;

    if (!componentApi || !stubApi) return [];

    return componentApi.membersMissingFrom(stubApi)
      .map((member) => this.violation(`stub missing ${member}`));
  }
}
