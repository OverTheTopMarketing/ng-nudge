import { ArtifactFile } from '../artifact-file';

export declare class Interface extends ArtifactFile {
  get path(): string;

  static get suffix(): string;
}
