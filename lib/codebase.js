import { Project } from 'ts-morph';
import { resolve } from 'path';
import { glob } from 'glob';
import { createProjectView } from './artifact/project-view.js';
import { Artifact } from './artifact/index.js';
import { HasInterface } from './policy/has-interface.policy.js';
import { HasStub } from './policy/has-stub.policy.js';
import { HasStyles } from './policy/has-styles.policy.js';
import { HasSpec } from './policy/has-spec.policy.js';

export class Codebase {
  #project;
  #config;
  #policies;

  constructor(config) {
    this.#config = config;
    const rawProject = new Project({
      tsConfigFilePath: config.tsConfigPath,
    });
    this.#project = createProjectView(rawProject, config.srcDir);

    this.#policies = [
      new HasSpec(config),
      new HasInterface(config),
      new HasStub(config),
      new HasStyles(config),
      ...config.customPolicies,
    ];
  }

  get policies() {
    return this.#policies;
  }

  get config() {
    return this.#config;
  }

  async artifacts() {
    const allArtifacts = [];

    for (const [role, def] of this.#config.artifactDefinitions) {
      const pattern = def.pattern;
      const files = await glob(pattern, {
        cwd: this.#config.srcDir,
      });

      for (const file of files) {
        const ArtifactClass = def.class || Artifact;
        const artifact = ArtifactClass.from(file, role, this.#project, def.expects);
        allArtifacts.push(artifact);
      }
    }

    return allArtifacts;
  }
}
