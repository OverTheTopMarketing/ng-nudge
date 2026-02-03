import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Pipe artifact.
 */
export class Pipe extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'pipe', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Pipe}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.pipe\.ts$/, '');
    return new Pipe(basePath, project);
  }
}
