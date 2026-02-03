export class ConsoleOutput {
  /** @type {'normal'|'quiet'|'silent'} */
  #verbosity;
  /** @type {boolean} */
  #showWarnings;
  /** @type {Set<string>} */
  #artifactsSeen = new Set();
  /** @type {Map<string, import('./violation.js').Violation[]>} */
  #byArtifact = new Map();

  /**
   * @param {{ showWarnings?: boolean, verbosity?: 'normal'|'quiet'|'silent' }} [options]
   */
  constructor({ showWarnings = true, verbosity = 'normal' } = {}) {
    this.#showWarnings = showWarnings;
    this.#verbosity = verbosity;
  }

  /**
   * @param {import('./violation.js').Violation} violation
   */
  add(violation) {
    this.#artifactsSeen.add(violation.componentName);
    if (!this.#byArtifact.has(violation.componentName)) {
      this.#byArtifact.set(violation.componentName, []);
    }
    this.#byArtifact.get(violation.componentName).push(violation);
  }

  /**
   * @param {string} artifactName
   */
  pass(artifactName) {
    this.#artifactsSeen.add(artifactName);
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
  }
}
