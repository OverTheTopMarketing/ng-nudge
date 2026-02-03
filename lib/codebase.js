import { Project } from 'ts-morph';
import { resolve } from 'path';
import { glob } from 'glob';
import { Artifact, Component } from './artifact/index.js';
import { HasInterface } from './policy/has-interface.policy.js';
import { HasStub } from './policy/has-stub.policy.js';
import { HasStyles } from './policy/has-styles.policy.js';
import { HasSpec } from './policy/has-spec.policy.js';

/**
 * @typedef {Object} Policy
 * @property {(artifact: Artifact) => boolean} applies
 * @property {(artifact: Artifact) => import('./violation.js').Violation[]} violations
 */

export class Codebase {
  /** @type {Project} */
  #project;
  /** @type {import('./config.js').Config} */
  #config;
  /** @type {Policy[]} */
  #policies;

  /**
   * @param {import('./config.js').Config} config
   */
  constructor(config) {
    this.#config = config;
    this.#project = new Project({
      tsConfigFilePath: config.tsConfigPath,
    });

    // Built-in policies
    this.#policies = [
      new HasSpec(),
      new HasInterface(),
      new HasStub(),
      new HasStyles(),
      ...config.customPolicies,
    ];
  }

  /** @returns {Policy[]} */
  get policies() {
    return this.#policies;
  }

  /** @returns {import('./config.js').Config} */
  get config() {
    return this.#config;
  }

  /** @returns {Promise<Artifact[]>} */
  async artifacts() {
    const allArtifacts = [];

    for (const [role, def] of this.#config.artifactDefinitions) {
      const pattern = def.pattern;
      const files = await glob(pattern, {
        cwd: this.#config.srcDir,
      });

      for (const file of files) {
        const fullPath = resolve(this.#config.srcDir, file);
        const ArtifactClass = def.class || Artifact;
        const artifact = ArtifactClass.from(fullPath, role, this.#project, def.expects);
        allArtifacts.push(artifact);
      }
    }

    return allArtifacts;
  }
}
