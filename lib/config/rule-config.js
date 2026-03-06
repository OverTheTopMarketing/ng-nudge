export class RuleConfig {
  #enabled;
  #severity;
  #withComment;

    constructor({ enabled = true, severity = 'error', withComment = undefined }) {
    this.#enabled = enabled;
    this.#severity = severity;
    this.#withComment = withComment;
  }

    static fromRc(data) {
    return new RuleConfig({
      enabled: data.enabled !== false,
      severity: data.severity || 'error',
      withComment: data.withComment,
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

    get withComment() {
    return this.#withComment;
  }
}
