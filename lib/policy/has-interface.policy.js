import { StubExists } from '../rule/stub-exists.rule.js';

/**
 * @typedef {import('../component/index.js').Component} Component
 * @typedef {import('../rule/stub-exists.rule.js').StubExists} Rule
 * @typedef {import('../violation.js').Violation} Violation
 */

export class HasInterface {
  /**
   * @param {Component} component
   * @returns {boolean}
   */
  applies(component) {
    return component.interface.exists;
  }

  /**
   * @param {Component} component
   * @returns {Rule[]}
   */
  rules(component) {
    return [new StubExists(component)];
  }

  /**
   * @param {Component} component
   * @returns {Violation[]}
   */
  violations(component) {
    if (!this.applies(component)) return [];
    return this.rules(component).flatMap(r => r.violations);
  }
}
