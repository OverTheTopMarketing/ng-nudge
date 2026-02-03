import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Guard artifact.
 */
export class Guard extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'guard', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Guard}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.guard\.ts$/, '');
    return new Guard(basePath, project);
  }
}
