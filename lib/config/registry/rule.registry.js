import { RuleConfig } from '../rule-config.js';

export class RuleRegistry {
  #configs;

  constructor(configs) {
    this.#configs = configs;
  }

  static async from(rcFile) {
    const configs = new Map();
    for (const [name, data] of Object.entries(rcFile.rules)) {
      configs.set(name, RuleConfig.fromRc(data));
    }
    return new RuleRegistry(configs);
  }

  get(name) {
    return this.#configs.get(name) || RuleConfig.default();
  }
}
