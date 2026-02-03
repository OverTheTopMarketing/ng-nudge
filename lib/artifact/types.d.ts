import { Project } from 'ts-morph';
import { ArtifactFile } from './artifact-file';
import { Spec } from './spec';

/**
 * Interface for simple artifact types (service, directive, pipe, guard, resolver, interceptor).
 * These share a common constructor and factory pattern.
 */
export interface SimpleArtifact {
  readonly name: string;
  readonly role: string;
  readonly project: Project;
  readonly expects: (typeof ArtifactFile)[];
  readonly basePath: string;
  readonly primaryPath: string;
  readonly primary: ArtifactFile;
  readonly spec: Spec;
  readonly hasSpec: boolean;

  expectsPiece(PieceClass: typeof ArtifactFile): boolean;
}

export interface SimpleArtifactConstructor {
  readonly expects: (typeof ArtifactFile)[];

  new (basePath: string, project: Project): SimpleArtifact;
  from(filePath: string, role: string, project: Project): SimpleArtifact;
}
