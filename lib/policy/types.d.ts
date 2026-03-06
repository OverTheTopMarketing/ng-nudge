import { Artifact } from '../artifact/artifact';
import { Violation } from '../violation';
import { Rule } from '../rule/types';

/**
 * Common policy interface.
 * T defaults to Artifact for per-artifact policies.
 * Use Policy<Codebase> for policies that apply to the codebase as a whole.
 */
export interface Policy<T = Artifact> {
  applies(subject: T): boolean;
  rules(subject: T): Rule[];
  violations(subject: T): Violation[];
}
