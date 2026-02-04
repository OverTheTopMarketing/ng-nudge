import { InterfaceExists } from '../rule/interface-exists.rule.js';
import { StubMatchesComponent } from '../rule/stub-matches-component.rule.js';
import { Component } from '../artifact/component.artifact.js';

export class HasStub {
  #config;

  constructor(config) {
    this.#config = config;
  }

  applies(artifact) {
    return artifact instanceof Component && artifact.stub.exists;
  }

  rules(artifact) {
    return [
      new InterfaceExists(artifact, this.#config),
      new StubMatchesComponent(artifact, this.#config),
    ];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
