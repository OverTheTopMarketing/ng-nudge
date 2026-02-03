import { ArtifactFile } from '../artifact-file.js';
import { ComponentApi } from '../api.js';

/**
 * Stub file for a Component (e.g., foo.component.stub.ts).
 */
export class Stub extends ArtifactFile {
  /** @returns {string} */
  get path() {
    return `${this.artifact.basePath}.component.stub.ts`;
  }

  /** @returns {ComponentApi|null} */
  get api() {
    return ComponentApi.from(this.path, this.artifact.project);
  }

  /** @returns {string} */
  static get suffix() {
    return '.stub.ts';
  }
}
