import { SpecExists } from '../rule/spec-exists.rule.js';
import { Spec } from '../artifact/spec.js';

/**
 * Policy: All artifacts that expect a Spec should have one.
 */
export class HasSpec {
  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {boolean}
   */
  applies(artifact) {
    return artifact.expectsPiece(Spec);
  }

  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {any[]}
   */
  rules(artifact) {
    return [new SpecExists(artifact)];
  }

  /**
   * @param {import('../artifact/artifact.js').Artifact} artifact
   * @returns {import('../violation.js').Violation[]}
   */
  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
