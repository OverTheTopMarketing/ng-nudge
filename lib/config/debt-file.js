import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { tsvParse, tsvFormat } from 'd3-dsv';
import { Debt } from '../debt.js';
import { HasDebt } from '../policy/has-debt.policy.js';

export class DebtFile {
  #basePath;
  #debt;

  constructor(basePath, debt) {
    this.#basePath = basePath;
    this.#debt = debt;
  }

  static from(configDir) {
    const basePath = join(configDir, 'debt');
    const path = basePath + '.tsv';
    if (!existsSync(path)) return new DebtFile(basePath, new Debt([]));
    const content = readFileSync(path, 'utf8');
    const rows = tsvParse(content);
    const entries = rows.map((row, i) => {
      // i + 2 because d3-dsv is 0-indexed and the header is row 1.
      if (!row.Rule) throw new Error(`${basePath}.tsv row ${i + 2}: Rule column is empty or missing`);
      if (!row.Artifact) throw new Error(`${basePath}.tsv row ${i + 2}: Artifact column is empty or missing`);
      return {
        rule: row.Rule,
        artifact: row.Artifact,
        comment: row.Comment || '',
      };
    });
    return new DebtFile(basePath, new Debt(entries));
  }

  get name() {
    return this.#basePath.split('/').pop();
  }

  get basePath() {
    return this.#basePath;
  }

  get entries() {
    return this.#debt.entries;
  }

  get size() {
    return this.#debt.size;
  }

  policy(config) {
    return new HasDebt(this, config);
  }

  filter(violations) {
    return this.#debt.filter(violations);
  }

  staleEntries(violations) {
    return this.#debt.staleEntries(violations);
  }

  update(violations) {
    const ownViolations = violations.filter(v => v.subject !== this);
    const kept = this.#debt.entries.filter(
      entry => !this.#debt.staleEntries(ownViolations).some(
        stale => stale.rule === entry.rule && stale.artifact === entry.artifact
      )
    );
    const newEntries = this.#debt.filter(ownViolations).map(v => ({
      rule: v.ruleName || '',
      artifact: v.subject.basePath,
      comment: '',
    }));
    const updated = new Debt([...kept, ...newEntries]);
    const rows = updated.entries.map(e => ({
      Rule: e.rule,
      Artifact: e.artifact,
      Comment: e.comment,
    }));
    writeFileSync(this.#basePath + '.tsv', tsvFormat(rows) + '\n', 'utf8');
    return updated;
  }
}
