import { Project } from 'ts-morph';
import { ArtifactFile } from './artifact-file';
import { Spec } from './spec';

export declare class Artifact {
  static get expects(): (typeof ArtifactFile)[];

  constructor(
    basePath: string,
    role: string,
    project: Project,
    expects?: (typeof ArtifactFile)[]
  );

  static from(
    filePath: string,
    role: string,
    project: Project,
    expects?: (typeof ArtifactFile)[]
  ): Artifact;

  get name(): string;
  get role(): string;
  get project(): Project;
  get expects(): (typeof ArtifactFile)[];
  get basePath(): string;
  get primaryPath(): string;
  get primary(): ArtifactFile;
  get spec(): Spec;
  get hasSpec(): boolean;

  expectsPiece(PieceClass: typeof ArtifactFile): boolean;
}
