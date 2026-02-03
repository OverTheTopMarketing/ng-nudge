import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Guard extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'guard', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.guard\.ts$/, '');
    return new Guard(basePath, project);
  }
}
