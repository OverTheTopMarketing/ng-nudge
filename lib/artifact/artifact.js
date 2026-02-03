import { ArtifactFile } from './artifact-file.js';
import { Spec } from './spec.js';

/**
 * Primary file for a base artifact (e.g., foo.service.ts).
 */
class PrimaryFile extends ArtifactFile {
  /** @returns {string} */
  get path() {
    return this.artifact.primaryPath;
  }

  /** @returns {string} */
  static get suffix() {
    return '.ts';
  }
}

/**
 * Base class for all conceptual units (bundles of related files).
 * Components, Services, Pipes, Guards, etc. all extend this class.
 */
export class Artifact {
  /** @type {string} */
  #basePath;
  /** @type {string} */
  #role;
  /** @type {import('ts-morph').Project} */
  #project;
  /** @type {typeof ArtifactFile[]} */
  #expects;
  /** @type {PrimaryFile|undefined} */
  #primary;
  /** @type {Spec|undefined} */
  #spec;

  /**
   * Default expected pieces for this artifact type.
   * Subclasses should override this.
   * @returns {typeof ArtifactFile[]}
   */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath - Path without the role suffix (e.g., "home-date" not "home-date.component.ts")
   * @param {string} role - The artifact role (e.g., "component", "service")
   * @param {import('ts-morph').Project} project
   * @param {typeof ArtifactFile[]} [expects] - Expected piece classes
   */
  constructor(basePath, role, project, expects = new.target.expects) {
    this.#basePath = basePath;
    this.#role = role;
    this.#project = project;
    this.#expects = expects;
  }

  /**
   * Factory method to create an Artifact from a file path.
   * @param {string} filePath - Full path to the primary file (e.g., "/path/to/home-date.service.ts")
   * @param {string} role - The artifact role
   * @param {import('ts-morph').Project} project
   * @param {typeof ArtifactFile[]} [expects]
   * @returns {Artifact}
   */
  static from(filePath, role, project, expects) {
    const basePath = filePath.replace(new RegExp(`\\.${role}\\.ts$`), '');
    return new this(basePath, role, project, expects);
  }

  /** @returns {string} */
  get name() {
    return this.#basePath.split('/').pop() ?? 'unknown';
  }

  /** @returns {string} */
  get role() {
    return this.#role;
  }

  /** @returns {import('ts-morph').Project} */
  get project() {
    return this.#project;
  }

  /** @returns {typeof ArtifactFile[]} */
  get expects() {
    return this.#expects;
  }

  /** @returns {string} */
  get basePath() {
    return this.#basePath;
  }

  /** @returns {string} */
  get primaryPath() {
    return `${this.#basePath}.${this.#role}.ts`;
  }

  /** @returns {PrimaryFile} */
  get primary() {
    if (!this.#primary) {
      this.#primary = new PrimaryFile(this);
    }
    return this.#primary;
  }

  /** @returns {Spec} */
  get spec() {
    if (!this.#spec) {
      this.#spec = new Spec(this, this.primary);
    }
    return this.#spec;
  }

  /** @returns {boolean} */
  get hasSpec() {
    return this.spec.exists;
  }

  /**
   * Check if this artifact expects a certain piece class.
   * @param {typeof ArtifactFile} PieceClass
   * @returns {boolean}
   */
  expectsPiece(PieceClass) {
    return this.#expects.includes(PieceClass);
  }
}
