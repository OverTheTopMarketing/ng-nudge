import { Artifact } from '../artifact/artifact';
import { Violation } from '../violation';
import { Rule } from '../rule/types';

/**
 * Common policy interface.
 */
export interface Policy {
  applies(artifact: Artifact): boolean;
  rules(artifact: Artifact): Rule[];
  violations(artifact: Artifact): Violation[];
}
