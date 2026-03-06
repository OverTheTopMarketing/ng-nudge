import { Severity } from '../severity.js';
import { Violation } from '../violation.js';

export class Rule {
  static name = 'unnamed';
  static defaultSeverity = Severity.Error;

  #artifact;
  #severity;
  #enabled;

  constructor(artifact, config) {
    this.#artifact = artifact;
    const ruleConfig = config?.ruleConfig(this.constructor.name);
    this.#severity = this.#resolveSeverity(ruleConfig);
    this.#enabled = ruleConfig?.enabled !== false;
  }

  get artifact() {
    return this.#artifact;
  }

  get severity() {
    return this.#severity;
  }

  #resolveSeverity(ruleConfig) {
    if (!ruleConfig) return this.constructor.defaultSeverity;

    if (ruleConfig.severity === 'warning') return Severity.Warning;
    if (ruleConfig.severity === 'error') return Severity.Error;
    return this.constructor.defaultSeverity;
  }

  violation(message) {
    return new Violation(this.#artifact.name, message, this.#severity, this);
  }

  get violations() {
    if (!this.#enabled) return [];
    return this.check();
  }

  check() {
    throw new Error('Subclass must implement check()');
  }
}
