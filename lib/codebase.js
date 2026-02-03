import { Project } from 'ts-morph';
import { resolve } from 'path';
import { glob } from 'glob';
import { Component } from './component/index.js';
import { HasInterface } from './policy/has-interface.policy.js';
import { HasStub } from './policy/has-stub.policy.js';
import { HasStyles } from './policy/has-styles.policy.js';

/**
 * @typedef {Object} Policy
 * @property {(component: Component) => boolean} applies
 * @property {(component: Component) => import('./violation.js').Violation[]} violations
 */

/**
 * @typedef {Object} CodebaseOptions
 * @property {string} [srcDir] - Path to source directory (default: ./src)
 * @property {string} [tsConfigPath] - Path to tsconfig.json (default: ./tsconfig.json)
 */

export class Codebase {
  /** @type {Project} */
  #project;
  /** @type {string} */
  #srcDir;
  /** @type {Policy[]} */
  #policies;

  /**
   * @param {CodebaseOptions} [options]
   */
  constructor(options = {}) {
    const cwd = process.cwd();
    this.#srcDir = options.srcDir ?? resolve(cwd, 'src');
    const tsConfigPath = options.tsConfigPath ?? resolve(cwd, 'tsconfig.json');
    
    this.#project = new Project({
      tsConfigFilePath: tsConfigPath,
    });
    this.#policies = [
      new HasInterface(),
      new HasStub(),
      new HasStyles(),
    ];
  }

  /** @returns {Policy[]} */
  get policies() { return this.#policies; }

  /** @returns {Promise<Component[]>} */
  async components() {
    const componentFiles = await glob('**/*.component.ts', { 
      cwd: this.#srcDir,
      ignore: ['**/*.stub.ts', '**/*.spec.ts']
    });
    return componentFiles.map(componentRelative => {
      const componentPath = resolve(this.#srcDir, componentRelative);
      return new Component(componentPath, this.#project);
    });
  }
}
