import { Artifact } from '../artifact/artifact';
import { ArtifactFile } from '../artifact/artifact-file';

export interface ArtifactDefinitionOptions {
  pattern: string;
  expects: (typeof ArtifactFile)[];
  class?: typeof Artifact;
}

export declare class ArtifactDefinition {
  constructor(role: string, options: ArtifactDefinitionOptions);

  static fromBuiltIn(role: string, ArtifactClass: typeof Artifact): ArtifactDefinition;
  static fromRc(role: string, data: object, existing?: ArtifactDefinition): ArtifactDefinition;

  get role(): string;
  get pattern(): string;
  get expects(): (typeof ArtifactFile)[];
  get class(): typeof Artifact;

  withClass(ArtifactClass: typeof Artifact): ArtifactDefinition;
}
