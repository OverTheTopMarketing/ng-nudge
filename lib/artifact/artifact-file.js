/**
 * Base class for artifact pieces (files that make up an artifact bundle).
 * Subclasses include Spec, Stub, Interface, etc.
 */
export class ArtifactFile {
  /** @type {import('./artifact.js').Artifact} */
  #artifact;

  /**
   * @param {import('./artifact.js').Artifact} artifact
   */
  constructor(artifact) {
    this.#artifact = artifact;
  }

  /** @returns {import('./artifact.js').Artifact} */
  get artifact() {
    return this.#artifact;
  }

  /**
   * The file path for this piece.
   * Subclasses must override this.
   * @returns {string}
   */
  get path() {
    throw new Error('Subclass must implement path getter');
  }

  /**
   * Whether this file exists.
   * @returns {boolean}
   */
  get exists() {
    return !!this.#artifact.project.getSourceFile(this.path);
  }

  /**
   * The suffix pattern for this piece type.
   * Used for declarative artifact definitions.
   * @returns {string}
   */
  static get suffix() {
    throw new Error('Subclass must implement static suffix getter');
  }
}
