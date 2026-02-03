import { SpecExists } from '../rule/spec-exists.rule.js';
import { Spec } from '../artifact/spec.js';

export class HasSpec {
  applies(artifact) {
    return artifact.expectsPiece(Spec);
  }

  rules(artifact) {
    return [new SpecExists(artifact)];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
