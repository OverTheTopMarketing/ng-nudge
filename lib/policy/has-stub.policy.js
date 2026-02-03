import { StubExists } from '../rule/stub-exists.rule.js';
import { InterfaceExists } from '../rule/interface-exists.rule.js';
import { StubMatchesComponent } from '../rule/stub-matches-component.rule.js';
import { Component } from '../artifact/component.artifact.js';

/**
 * Policy: Components with stubs should have matching APIs.
 * Only applies to Component artifacts.
 */
export class HasStub {
  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {boolean}
   */
  applies(artifact) {
    return artifact instanceof Component && artifact.stub.exists;
  }

  /**
   * @param {Component} artifact
   * @returns {any[]}
   */
  rules(artifact) {
    return [
      new InterfaceExists(artifact),
      new StubMatchesComponent(artifact),
    ];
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
