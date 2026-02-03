import { ArtifactFile } from '../artifact-file.js';
import { ComponentApi } from '../api.js';

export class ComponentClass extends ArtifactFile {
    get path() {
    return this.artifact.primaryPath;
  }

    get api() {
    return ComponentApi.from(this.path, this.artifact.project);
  }

    static get suffix() {
    return '.ts';
  }
}
