import { ArtifactFile } from '../artifact-file';
import { ComponentApi } from '../api';

export declare class ComponentClass extends ArtifactFile {
  get path(): string;
  get api(): ComponentApi | null;

  static get suffix(): string;
}
