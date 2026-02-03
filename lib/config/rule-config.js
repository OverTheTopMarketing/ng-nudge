export class RuleConfig {
  #enabled;
  #severity;

    constructor({ enabled = true, severity = 'error' }) {
    this.#enabled = enabled;
    this.#severity = severity;
  }

    static fromRc(data) {
    return new RuleConfig({
      enabled: data.enabled !== false,
      severity: data.severity || 'error',
    });
  }

    static default() {
    return new RuleConfig({ enabled: true, severity: 'error' });
  }

    get enabled() {
    return this.#enabled;
  }

    get severity() {
    return this.#severity;
  }
}
