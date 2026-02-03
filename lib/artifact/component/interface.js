import { ArtifactFile } from '../artifact-file.js';

/**
 * Interface file for a Component (e.g., foo.component.i.d.ts).
 */
export class Interface extends ArtifactFile {
  /** @returns {string} */
  get path() {
    return `${this.artifact.basePath}.component.i.d.ts`;
  }

  /** @returns {string} */
  static get suffix() {
    return '.i.d.ts';
  }
}
