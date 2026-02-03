import { StubExists } from '../rule/stub-exists.rule.js';
import { Component } from '../artifact/component.artifact.js';

export class HasInterface {
  applies(artifact) {
    return artifact instanceof Component && artifact.interface.exists;
  }

  rules(artifact) {
    return [new StubExists(artifact)];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
