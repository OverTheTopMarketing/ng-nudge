import { ArtifactFile } from '../artifact-file';
import { InterfaceApi } from '../interface-api';

export declare class Interface extends ArtifactFile {
  get path(): string;
  get api(): InterfaceApi;

  static get suffix(): string;
}
