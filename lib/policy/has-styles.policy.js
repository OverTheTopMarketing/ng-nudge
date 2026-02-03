import { PreferCssOverScss } from '../rule/prefer-css-over-scss.rule.js';

/**
 * @typedef {import('../component/index.js').Component} Component
 * @typedef {import('../violation.js').Violation} Violation
 */

export class HasStyles {
  /**
   * @param {Component} component
   * @returns {boolean}
   */
  applies(component) {
    return component.hasCss || component.hasScss;
  }

  /**
   * @param {Component} component
   * @returns {any[]}
   */
  rules(component) {
    return [new PreferCssOverScss(component)];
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
