import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Interceptor extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'interceptor', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.interceptor\.ts$/, '');
    return new Interceptor(basePath, project);
  }
}
