export class Debt {
  #entries;

  constructor(entries) {
    for (const [i, entry] of entries.entries()) {
      if (typeof entry.rule !== 'string' || entry.rule === '') {
        throw new Error(`Debt entry ${i + 1} has an empty or missing rule`);
      }
      if (typeof entry.artifact !== 'string' || entry.artifact === '') {
        throw new Error(`Debt entry ${i + 1} has an empty or missing artifact`);
      }
    }
    this.#entries = entries;
  }

  static snapshot(violations) {
    for (const v of violations) {
      if (!v.ruleName) {
        throw new Error(`Cannot snapshot a violation without a ruleName: ${v.subject.basePath} — ${v.message}`);
      }
    }
    const entries = violations.map(v => ({
      rule: v.ruleName,
      artifact: v.subject.basePath,
      comment: '',
    }));
    return new Debt(entries);
  }

  #matches(entry, violation) {
    if (!violation.ruleName) {
      throw new Error(`Cannot match a violation without a ruleName: ${violation.subject.basePath} — ${violation.message}`);
    }
    return entry.rule === violation.ruleName && entry.artifact === violation.subject.basePath;
  }

  includes(violation) {
    return this.#entries.some(e => this.#matches(e, violation));
  }

  filter(violations) {
    return violations.filter(v => !this.includes(v));
  }

  staleEntries(violations) {
    return this.#entries.filter(entry =>
      !violations.some(v => this.#matches(entry, v))
    );
  }

  get entries() {
    return this.#entries;
  }

  get size() {
    return this.#entries.length;
  }

  sorted() {
    return [...this.#entries].sort((a, b) =>
      a.rule.localeCompare(b.rule) || a.artifact.localeCompare(b.artifact)
    );
  }
}
