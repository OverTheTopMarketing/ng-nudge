import { Rule } from './rule.js';

export class StubExists extends Rule {
  static name = 'stub-exists';

  check() {
    if (!this.artifact.stub.exists) {
      return [this.violation('stub file missing')];
    }
    return [];
  }
}
