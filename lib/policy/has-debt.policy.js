import { HasDebtRule } from '../rule/has-debt.rule.js';

export class HasDebt {
  #debtFile;
  #config;

  constructor(debtFile, config) {
    this.#debtFile = debtFile;
    this.#config = config;
  }

  applies(_codebase) {
    if (this.#debtFile.size === 0) return false;
    const ruleConfig = this.#config.ruleConfig(HasDebtRule.name);
    if (ruleConfig.withComment === undefined) return false;
    return ruleConfig.enabled !== false;
  }

  rules(_codebase) {
    return [new HasDebtRule(this.#debtFile, this.#config)];
  }

  violations(codebase) {
    if (!this.applies(codebase)) return [];
    return this.rules(codebase).flatMap(r => r.violations);
  }
}
