import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Interceptor artifact.
 */
export class Interceptor extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'interceptor', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Interceptor}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.interceptor\.ts$/, '');
    return new Interceptor(basePath, project);
  }
}
