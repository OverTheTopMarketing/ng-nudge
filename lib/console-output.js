export class ConsoleOutput {
  #verbosity;
  #showWarnings;
  #artifactsSeen = new Set();
  #byArtifact = new Map();
  #payoffs = [];
  #debtInstructionNeeded = false;
  #debtUpdatedInfo = null;

  constructor({ showWarnings = true, verbosity = 'normal' } = {}) {
    this.#showWarnings = showWarnings;
    this.#verbosity = verbosity;
  }

  add(violation) {
    this.#artifactsSeen.add(violation.componentName);
    if (!this.#byArtifact.has(violation.componentName)) {
      this.#byArtifact.set(violation.componentName, []);
    }
    this.#byArtifact.get(violation.componentName)?.push(violation);
  }

  pass(artifactName) {
    this.#artifactsSeen.add(artifactName);
  }

  payoff(artifactName, ruleName) {
    this.#payoffs.push({ artifact: artifactName, rule: ruleName });
  }

  debtInstruction() {
    this.#debtInstructionNeeded = true;
  }

  debtUpdated(path, count) {
    this.#debtUpdatedInfo = { path, count };
  }

  finish() {
    if (this.#verbosity === 'silent') return;

    for (const artifactName of this.#artifactsSeen) {
      const allViolations = this.#byArtifact.get(artifactName) || [];
      const violations = this.#showWarnings 
        ? allViolations 
        : allViolations.filter(v => v.causesFailure);

      const hasErrors = violations.some(v => v.causesFailure);
      
      if (this.#verbosity === 'quiet' && !hasErrors) continue;

      if (violations.length === 0) {
        console.log(`✓ ${artifactName}`);
      } else {
        const symbol = hasErrors ? '✗' : '⚠';
        console.log(`${symbol} ${artifactName}:`);
        for (const v of violations) {
          v.severity.log(`   ${v.severity.symbol} ${v.message}`);
        }
      }
    }

    if (this.#verbosity === 'normal') {
      const count = this.#artifactsSeen.size;
      if (count === 0) {
        console.log('No artifacts require verification.');
      } else {
        console.log(`\nChecked ${count} artifact(s).`);
      }
    }

    if (this.#payoffs.length > 0 && this.#verbosity !== 'silent') {
      console.log('\n★  Debt paid off:');
      for (const { artifact, rule } of this.#payoffs) {
        console.log(`   ${artifact} no longer owes ${rule}`);
      }
    }

    if (this.#debtInstructionNeeded && this.#verbosity !== 'silent') {
      console.log('\nRun `npx ng-nudge --update-debt` to update debt.tsv');
    }

    if (this.#debtUpdatedInfo && this.#verbosity !== 'silent') {
      console.log(`\nUpdated ${this.#debtUpdatedInfo.path} (${this.#debtUpdatedInfo.count} entries)`);
    }
  }
}
