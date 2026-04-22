import { ArtifactFile } from '../artifact-file.js';
import { InterfaceApi } from '../interface-api.js';

export class Interface extends ArtifactFile {
    get path() {
    return `${this.artifact.basePath}.component.i.d.ts`;
  }

    get api() {
    return InterfaceApi.from(this.path, this.artifact.project);
  }

    static get suffix() {
    return '.i.d.ts';
  }
}
