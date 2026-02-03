import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Resolver artifact.
 */
export class Resolver extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'resolver', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Resolver}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.resolver\.ts$/, '');
    return new Resolver(basePath, project);
  }
}
