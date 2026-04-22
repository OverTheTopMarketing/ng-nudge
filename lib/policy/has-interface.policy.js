import { StubExists } from '../rule/stub-exists.rule.js';
import { InterfaceMatchesComponent } from '../rule/interface-matches-component.rule.js';
import { Component } from '../artifact/component.artifact.js';

export class HasInterface {
  #config;

  constructor(config) {
    this.#config = config;
  }

  applies(artifact) {
    return artifact instanceof Component && artifact.interface.exists;
  }

  rules(artifact) {
    return [
      new StubExists(artifact, this.#config),
      new InterfaceMatchesComponent(artifact, this.#config),
    ];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
