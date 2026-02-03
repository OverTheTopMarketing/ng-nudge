export class ArtifactFile {
    #artifact;

    constructor(artifact) {
    this.#artifact = artifact;
  }

    get artifact() {
    return this.#artifact;
  }

    get path() {
    throw new Error('Subclass must implement path getter');
  }

    get exists() {
    return !!this.#artifact.project.getSourceFile(this.path);
  }

    static get suffix() {
    throw new Error('Subclass must implement static suffix getter');
  }
}
