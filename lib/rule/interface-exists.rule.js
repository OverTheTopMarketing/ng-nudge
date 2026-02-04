import { Rule } from './rule.js';

export class InterfaceExists extends Rule {
  static name = 'interface-exists';

  check() {
    if (!this.artifact.interface.exists) {
      return [this.violation('interface file missing')];
    }
    return [];
  }
}
