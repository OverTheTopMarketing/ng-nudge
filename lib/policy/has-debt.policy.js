import { HasDebtRule } from '../rule/has-debt.rule.js';

export class HasDebt {
  #debt;
  #config;

  constructor(debt, config) {
    this.#debt = debt;
    this.#config = config;
  }

  applies(_codebase) {
    if (this.#debt.size === 0) return false;
    const ruleConfig = this.#config.ruleConfig(HasDebtRule.name);
    if (ruleConfig.withComment === undefined) return false;
    return ruleConfig.enabled !== false;
  }

  rules(_codebase) {
    return [new HasDebtRule(this.#debt, this.#config)];
  }

  violations(codebase) {
    if (!this.applies(codebase)) return [];
    return this.rules(codebase).flatMap(r => r.violations);
  }
}
