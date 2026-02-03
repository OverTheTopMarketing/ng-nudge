import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { SimpleArtifact, SimpleArtifactConstructor } from './types';

export declare class Guard extends Artifact implements SimpleArtifact {
  constructor(basePath: string, project: Project);
  static from(filePath: string, role: string, project: Project): Guard;
}

export declare const Guard: SimpleArtifactConstructor;
