import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Resolver extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'resolver', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.resolver\.ts$/, '');
    return new Resolver(basePath, project);
  }
}
