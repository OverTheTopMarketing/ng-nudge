import { Project } from 'ts-morph';
import { Artifact } from './artifact';

export declare class ArtifactFile {
  constructor(artifact: Artifact);

  get artifact(): Artifact;
  get path(): string;
  get exists(): boolean;

  static get suffix(): string;
}
