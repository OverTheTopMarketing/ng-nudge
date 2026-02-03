import { ArtifactFile } from './artifact-file';
import { Artifact } from './artifact';

export declare class Spec extends ArtifactFile {
  constructor(artifact: Artifact, specifies?: ArtifactFile);

  get specifies(): ArtifactFile | undefined;
  get path(): string;

  static get suffix(): string;
}
