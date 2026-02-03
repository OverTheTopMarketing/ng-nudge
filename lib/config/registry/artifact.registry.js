import { join } from 'path';
import { BuiltInArtifacts } from '../../artifact/index.js';
import { ArtifactDefinition } from '../artifact-definition.js';
import { ExtensionDirectory } from '../extension-directory.js';

export class ArtifactRegistry {
  #definitions;

  constructor(definitions) {
    this.#definitions = definitions;
  }

  static async from(rcFile) {
    const defs = new Map();

    for (const [role, ArtifactClass] of Object.entries(BuiltInArtifacts)) {
      defs.set(role, ArtifactDefinition.fromBuiltIn(role, ArtifactClass));
    }

    for (const [role, data] of Object.entries(rcFile.artifacts)) {
      const existing = defs.get(role);
      defs.set(role, ArtifactDefinition.fromRc(role, data, existing));
    }

    const extDir = new ExtensionDirectory(join(rcFile.configDir, 'artifacts'), '.artifact.js');
    for (const [role, ArtifactClass] of await extDir.modules()) {
      const existing = defs.get(role);
      defs.set(role, existing ? existing.withClass(ArtifactClass) : ArtifactDefinition.fromBuiltIn(role, ArtifactClass));
    }

    return new ArtifactRegistry(defs);
  }

  [Symbol.iterator]() {
    return this.#definitions.entries();
  }

  get(role) {
    return this.#definitions.get(role);
  }
}
