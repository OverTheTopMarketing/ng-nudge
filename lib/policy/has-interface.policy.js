import { StubExists } from '../rule/stub-exists.rule.js';
import { Component } from '../artifact/component.artifact.js';

/**
 * Policy: Components with interface files must have stubs.
 * Only applies to Component artifacts.
 */
export class HasInterface {
  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {boolean}
   */
  applies(artifact) {
    return artifact instanceof Component && artifact.interface.exists;
  }

  /**
   * @param {Component} artifact
   * @returns {any[]}
   */
  rules(artifact) {
    return [new StubExists(artifact)];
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
