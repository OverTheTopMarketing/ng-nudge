import { Severity } from '../severity.js';
import { Violation } from '../violation.js';

export class HasDebtRule {
  static name = 'has-debt';

  #debtFile;
  #config;

  constructor(debtFile, config) {
    this.#debtFile = debtFile;
    this.#config = config;
  }

  get violations() {
    const ruleConfig = this.#config.ruleConfig(HasDebtRule.name);
    const baseSeverity = ruleConfig.severity === 'warning' ? Severity.Warning : Severity.Error;
    const withComment = ruleConfig.withComment;

    return this.#debtFile.entries
      .map(entry => {
        const severity = this.#resolveSeverity(entry, baseSeverity, withComment);
        if (!severity) return null;
        const detail = entry.comment
          ? `${entry.rule}\t${entry.artifact}\t${entry.comment}`
          : `${entry.rule}\t${entry.artifact}`;
        return new Violation(this.#debtFile, detail, severity, this);
      })
      .filter(Boolean);
  }

  #resolveSeverity(entry, baseSeverity, withComment) {
    if (!entry.comment || !withComment) return baseSeverity;

    if (withComment === true) {
      return this.#cap(baseSeverity, 'warning');
    }

    if (typeof withComment === 'string') {
      return this.#cap(baseSeverity, withComment);
    }

    if (typeof withComment === 'object') {
      const matches = withComment.matching
        ? new RegExp(withComment.matching).test(entry.comment)
        : true;
      return matches
        ? this.#cap(baseSeverity, withComment.maxSeverity)
        : baseSeverity;
    }

    return baseSeverity;
  }

  #cap(baseSeverity, maxSeverityName) {
    if (maxSeverityName === 'none') return null;
    if (maxSeverityName === 'warning') return Severity.Warning;
    return baseSeverity;
  }
}
