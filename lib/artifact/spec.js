import { ArtifactFile } from './artifact-file.js';

export class Spec extends ArtifactFile {
    #specifies;

    constructor(artifact, specifies) {
    super(artifact);
    this.#specifies = specifies;
  }

    get specifies() {
    return this.#specifies;
  }

    get path() {
    if (this.#specifies) {
      return this.#specifies.path.replace(/\.ts$/, '.spec.ts');
    }
    // Fallback to artifact's primary path
    return this.artifact.primaryPath.replace(/\.ts$/, '.spec.ts');
  }

    static get suffix() {
    return '.spec.ts';
  }
}
