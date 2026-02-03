import { StubExists } from '../rule/stub-exists.rule.js';
import { InterfaceExists } from '../rule/interface-exists.rule.js';
import { StubMatchesComponent } from '../rule/stub-matches-component.rule.js';
import { Component } from '../artifact/component.artifact.js';

export class HasStub {
  applies(artifact) {
    return artifact instanceof Component && artifact.stub.exists;
  }

  rules(artifact) {
    return [
      new InterfaceExists(artifact),
      new StubMatchesComponent(artifact),
    ];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
