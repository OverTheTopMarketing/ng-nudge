import { ArtifactFile } from './artifact-file.js';
import { Spec } from './spec.js';

class PrimaryFile extends ArtifactFile {
    get path() {
    return this.artifact.primaryPath;
  }

    static get suffix() {
    return '.ts';
  }
}

export class Artifact {
    #basePath;
    #role;
    #project;
    #expects;
    #primary;
    #spec;

    static get expects() {
    return [Spec];
  }

    constructor(basePath, role, project, expects = new.target.expects) {
    this.#basePath = basePath;
    this.#role = role;
    this.#project = project;
    this.#expects = expects;
  }

    static from(filePath, role, project, expects) {
    const basePath = filePath.replace(new RegExp(`\\.${role}\\.ts$`), '');
    return new this(basePath, role, project, expects);
  }

    get name() {
    return this.#basePath.split('/').pop() ?? 'unknown';
  }

    get role() {
    return this.#role;
  }

    get project() {
    return this.#project;
  }

    get expects() {
    return this.#expects;
  }

    get basePath() {
    return this.#basePath;
  }

    get primaryPath() {
    return `${this.#basePath}.${this.#role}.ts`;
  }

    get primary() {
    if (!this.#primary) {
      this.#primary = new PrimaryFile(this);
    }
    return this.#primary;
  }

    get spec() {
    if (!this.#spec) {
      this.#spec = new Spec(this, this.primary);
    }
    return this.#spec;
  }

    get hasSpec() {
    return this.spec.exists;
  }

    expectsPiece(PieceClass) {
    return this.#expects.includes(PieceClass);
  }
}
