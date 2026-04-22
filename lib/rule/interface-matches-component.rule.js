import { Rule } from './rule.js';

export class InterfaceMatchesComponent extends Rule {
  static name = 'interface-matches-component';

  check() {
    const componentApi = this.artifact.class.api;
    const interfaceApi = this.artifact.interface.api;

    if (!componentApi || !interfaceApi) return [];

    return componentApi.membersMissingFrom(interfaceApi)
      .map((member) => this.violation(`interface missing ${member}`));
  }
}
