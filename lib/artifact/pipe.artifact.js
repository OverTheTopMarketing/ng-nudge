import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Pipe extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'pipe', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.pipe\.ts$/, '');
    return new Pipe(basePath, project);
  }
}
