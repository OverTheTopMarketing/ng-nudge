import { Artifact, BuiltInArtifacts, Spec } from '../artifact/index.js';

export class ArtifactDefinition {
  #role;
  #pattern;
  #expects;
  #class;

    constructor(role, { pattern, expects, class: ArtifactClass }) {
    this.#role = role;
    this.#pattern = pattern;
    this.#expects = expects;
    this.#class = ArtifactClass || Artifact;
  }

    static fromBuiltIn(role, ArtifactClass) {
    return new ArtifactDefinition(role, {
      pattern: `**/*.${role}.ts`,
      expects: ArtifactClass.expects,
      class: ArtifactClass,
    });
  }

    static fromRc(role, data, existing) {
    if (existing) {
      return new ArtifactDefinition(role, {
        pattern: data.pattern || existing.pattern,
        expects: data.expects || existing.expects,
        class: existing.class,
      });
    }
    return new ArtifactDefinition(role, {
      pattern: data.pattern || `**/*.${role}.ts`,
      expects: data.expects || [Spec],
      class: Artifact,
    });
  }

    get role() {
    return this.#role;
  }

    get pattern() {
    return this.#pattern;
  }

    get expects() {
    return this.#expects;
  }

    get class() {
    return this.#class;
  }

    withClass(ArtifactClass) {
    return new ArtifactDefinition(this.#role, {
      pattern: this.#pattern,
      expects: this.#expects,
      class: ArtifactClass,
    });
  }
}
