import { ArtifactFile } from '../artifact-file';
import { ComponentApi } from '../api';

export declare class Stub extends ArtifactFile {
  get path(): string;
  get api(): ComponentApi | null;

  static get suffix(): string;
}
