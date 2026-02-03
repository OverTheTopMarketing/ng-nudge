import { Artifact } from './artifact.js';
import { Spec } from './spec.js';

/**
 * Angular Directive artifact.
 */
export class Directive extends Artifact {
  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'directive', project);
  }

  /**
   * Factory method.
   * @param {string} filePath
   * @param {string} _role
   * @param {import('ts-morph').Project} project
   * @returns {Directive}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.directive\.ts$/, '');
    return new Directive(basePath, project);
  }
}
