import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Service extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'service', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.service\.ts$/, '');
    return new Service(basePath, project);
  }
}
