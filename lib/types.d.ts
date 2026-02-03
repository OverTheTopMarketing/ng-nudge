import type { Artifact } from '../artifact/types.js';
import type { Violation } from '../violation.js';

/**
 * A rule checks a specific condition on an artifact.
 */
export interface Rule {
  readonly artifact: Artifact;
  readonly violations: Violation[];
}

/**
 * A policy determines which rules apply to which artifacts.
 */
export interface Policy {
  /**
   * Does this policy apply to the given artifact?
   */
  applies(artifact: Artifact): boolean;

  /**
   * Get the rules to run for this artifact.
   */
  rules(artifact: Artifact): Rule[];

  /**
   * Get all violations for this artifact.
   */
  violations(artifact: Artifact): Violation[];
}
