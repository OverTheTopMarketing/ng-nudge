import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { SimpleArtifact, SimpleArtifactConstructor } from './types';

export declare class Resolver extends Artifact implements SimpleArtifact {
  constructor(basePath: string, project: Project);
  static from(filePath: string, role: string, project: Project): Resolver;
}

export declare const Resolver: SimpleArtifactConstructor;
