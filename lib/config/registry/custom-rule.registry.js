import { join } from 'path';
import { ExtensionDirectory } from '../extension-directory.js';

export class CustomRuleRegistry {
  #rules;

  constructor(rules) {
    this.#rules = rules;
  }

  static async from(rcFile) {
    const dir = new ExtensionDirectory(join(rcFile.configDir, 'rules'), '.rule.js');
    const classes = await dir.modules();
    return new CustomRuleRegistry([...classes.values()]);
  }

  all() {
    return this.#rules;
  }

  [Symbol.iterator]() {
    return this.#rules[Symbol.iterator]();
  }
}
