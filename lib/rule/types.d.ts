import { Artifact } from '../artifact/artifact';
import { Violation } from '../violation';

/**
 * Common rule interface.
 */
export interface Rule {
  readonly violations: Violation[];
}

/**
 * Rule constructor interface.
 */
export interface RuleConstructor<T extends Artifact = Artifact> {
  new (artifact: T): Rule;
}
