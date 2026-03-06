import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { tsvParse, tsvFormat } from 'd3-dsv';
import { Debt } from '../debt.js';
import { HasDebt } from '../policy/has-debt.policy.js';

export class DebtFile {
  #path;
  #debt;

  constructor(path, debt) {
    this.#path = path;
    this.#debt = debt;
  }

  static from(configDir) {
    const path = join(configDir, 'debt.tsv');
    if (!existsSync(path)) return new DebtFile(path, new Debt([]));
    const content = readFileSync(path, 'utf8');
    const rows = tsvParse(content);
    const entries = rows.map((row, i) => {
      // i + 2 because d3-dsv is 0-indexed and the header is row 1.
      if (!row.Rule) throw new Error(`debt.tsv row ${i + 2}: Rule column is empty or missing`);
      if (!row.Artifact) throw new Error(`debt.tsv row ${i + 2}: Artifact column is empty or missing`);
      return {
        rule: row.Rule,
        artifact: row.Artifact,
        comment: row.Comment || '',
      };
    });
    return new DebtFile(path, new Debt(entries));
  }

  get debt() {
    return this.#debt;
  }

  get path() {
    return this.#path;
  }

  policy(config) {
    return new HasDebt(this.#debt, config);
  }

  update(violations) {
    const kept = this.#debt.entries.filter(
      entry => !this.#debt.staleEntries(violations).some(
        stale => stale.rule === entry.rule && stale.artifact === entry.artifact
      )
    );
    const newEntries = this.#debt.filter(violations).map(v => ({
      rule: v.ruleName || '',
      artifact: v.componentName,
      comment: '',
    }));
    const updated = new Debt([...kept, ...newEntries]);
    const rows = updated.entries.map(e => ({
      Rule: e.rule,
      Artifact: e.artifact,
      Comment: e.comment,
    }));
    writeFileSync(this.#path, tsvFormat(rows) + '\n', 'utf8');
    return updated;
  }
}
