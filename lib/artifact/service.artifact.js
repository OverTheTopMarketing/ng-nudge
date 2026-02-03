import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Service artifact.
 */
export class Service extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'service', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Service}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.service\.ts$/, '');
    return new Service(basePath, project);
  }
}
