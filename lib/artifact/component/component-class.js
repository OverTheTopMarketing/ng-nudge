import { ArtifactFile } from '../artifact-file.js';
import { ComponentApi } from '../api.js';

/**
 * Main class file for a Component (e.g., foo.component.ts).
 */
export class ComponentClass extends ArtifactFile {
  /** @returns {string} */
  get path() {
    return this.artifact.primaryPath;
  }

  /** @returns {ComponentApi|null} */
  get api() {
    return ComponentApi.from(this.path, this.artifact.project);
  }

  /** @returns {string} */
  static get suffix() {
    return '.ts';
  }
}
