import { ArtifactFile } from '../artifact-file.js';
import { ComponentApi } from '../api.js';

export class Stub extends ArtifactFile {
    get path() {
    return `${this.artifact.basePath}.component.stub.ts`;
  }

    get api() {
    return ComponentApi.from(this.path, this.artifact.project);
  }

    static get suffix() {
    return '.stub.ts';
  }
}
