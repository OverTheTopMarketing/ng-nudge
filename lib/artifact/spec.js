import { ArtifactFile } from './artifact-file.js';

/**
 * Spec file for an artifact (e.g., foo.component.spec.ts).
 * Holds a reference to the ArtifactFile it specifies (tests).
 */
export class Spec extends ArtifactFile {
  /** @type {ArtifactFile} */
  #specifies;

  /**
   * @param {import('./artifact.js').Artifact} artifact
   * @param {ArtifactFile} specifies - The artifact file this spec tests
   */
  constructor(artifact, specifies) {
    super(artifact);
    this.#specifies = specifies;
  }

  /** @returns {ArtifactFile} */
  get specifies() {
    return this.#specifies;
  }

  /** @returns {string} */
  get path() {
    // Derive path from what we specify
    return this.#specifies.path.replace(/\.ts$/, '.spec.ts');
  }

  /** @returns {string} */
  static get suffix() {
    return '.spec.ts';
  }
}
