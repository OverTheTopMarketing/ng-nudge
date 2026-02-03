import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { SimpleArtifact, SimpleArtifactConstructor } from './types';

export declare class Service extends Artifact implements SimpleArtifact {
  constructor(basePath: string, project: Project);
  static from(filePath: string, role: string, project: Project): Service;
}

export declare const Service: SimpleArtifactConstructor;
