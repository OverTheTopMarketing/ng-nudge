export class ConsoleOutput {
  /** @type {'normal'|'quiet'|'silent'} */
  #verbosity;
  /** @type {boolean} */
  #showWarnings;
  /** @type {Set<string>} */
  #componentsSeen = new Set();
  /** @type {Map<string, import('./violation.js').Violation[]>} */
  #byComponent = new Map();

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
    this.#componentsSeen.add(violation.componentName);
    if (!this.#byComponent.has(violation.componentName)) {
      this.#byComponent.set(violation.componentName, []);
    }
    this.#byComponent.get(violation.componentName).push(violation);
  }

  /**
   * @param {string} componentName
   */
  pass(componentName) {
    this.#componentsSeen.add(componentName);
  }

  finish() {
    if (this.#verbosity === 'silent') return;

    for (const componentName of this.#componentsSeen) {
      const allViolations = this.#byComponent.get(componentName) || [];
      const violations = this.#showWarnings 
        ? allViolations 
        : allViolations.filter(v => v.causesFailure);

      const hasErrors = violations.some(v => v.causesFailure);
      
      if (this.#verbosity === 'quiet' && !hasErrors) continue;

      if (violations.length === 0) {
        console.log(`✓ ${componentName}`);
      } else {
        const symbol = hasErrors ? '✗' : '⚠';
        console.log(`${symbol} ${componentName}:`);
        for (const v of violations) {
          v.severity.log(`   ${v.severity.symbol} ${v.message}`);
        }
      }
    }

    if (this.#verbosity === 'normal') {
      const count = this.#componentsSeen.size;
      if (count === 0) {
        console.log('No components require verification.');
      } else {
        console.log(`\nChecked ${count} component(s).`);
      }
    }
  }
}
