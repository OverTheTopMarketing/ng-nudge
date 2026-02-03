import { PreferCssOverScss } from '../rule/prefer-css-over-scss.rule.js';
import { Component } from '../artifact/component.artifact.js';

/**
 * Policy: Components with styles should prefer CSS over SCSS.
 * Only applies to Component artifacts.
 */
export class HasStyles {
  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {boolean}
   */
  applies(artifact) {
    return artifact instanceof Component && (artifact.hasCss || artifact.hasScss);
  }

  /**
   * @param {Component} artifact
   * @returns {any[]}
   */
  rules(artifact) {
    return [new PreferCssOverScss(artifact)];
  }

  /**
   * @param {Component} artifact
   * @returns {import('../violation.js').Violation[]}
   */
  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
