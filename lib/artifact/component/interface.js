import { ArtifactFile } from '../artifact-file.js';

export class Interface extends ArtifactFile {
    get path() {
    return `${this.artifact.basePath}.component.i.d.ts`;
  }

    static get suffix() {
    return '.i.d.ts';
  }
}
