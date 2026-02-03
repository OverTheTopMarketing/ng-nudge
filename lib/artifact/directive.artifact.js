import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

export class Directive extends Artifact {
    static get expects() {
    return [Spec];
  }

    constructor(basePath, project) {
    super(basePath, 'directive', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.directive\.ts$/, '');
    return new Directive(basePath, project);
  }
}
