import { join } from 'path';
import { ExtensionDirectory } from '../extension-directory.js';

export class PolicyRegistry {
  #policies;

  constructor(policies) {
    this.#policies = policies;
  }

  static async from(rcFile) {
    const dir = new ExtensionDirectory(join(rcFile.configDir, 'policies'), '.policy.js');
    const classes = await dir.modules();
    const instances = [...classes.values()].map(P => new P());
    return new PolicyRegistry(instances);
  }

  all() {
    return this.#policies;
  }

  [Symbol.iterator]() {
    return this.#policies[Symbol.iterator]();
  }
}
