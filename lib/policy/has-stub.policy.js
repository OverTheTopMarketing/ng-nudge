import { InterfaceExists } from '../rule/interface-exists.rule.js';
import { StubMatchesComponent } from '../rule/stub-matches-component.rule.js';

/**
 * @typedef {import('../component/index.js').Component} Component
 * @typedef {import('../violation.js').Violation} Violation
 */

export class HasStub {
  /**
   * @param {Component} component
   * @returns {boolean}
   */
  applies(component) {
    return component.stub.exists;
  }

  /**
   * @param {Component} component
   * @returns {any[]}
   */
  rules(component) {
    return [
      new InterfaceExists(component),
      new StubMatchesComponent(component),
    ];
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
