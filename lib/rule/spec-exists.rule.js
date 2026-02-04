import { Rule } from './rule.js';

export class SpecExists extends Rule {
  static name = 'spec-exists';

  check() {
    if (!this.artifact.hasSpec) {
      return [this.violation('spec file missing')];
    }
    return [];
  }
}
