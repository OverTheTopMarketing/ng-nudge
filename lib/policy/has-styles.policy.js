import { PreferCssOverScss } from '../rule/prefer-css-over-scss.rule.js';
import { Component } from '../artifact/component.artifact.js';

export class HasStyles {
  #config;

  constructor(config) {
    this.#config = config;
  }

  applies(artifact) {
    return artifact instanceof Component;
  }

  rules(artifact) {
    return [new PreferCssOverScss(artifact, this.#config)];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
