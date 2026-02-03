import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { SimpleArtifact, SimpleArtifactConstructor } from './types';

export declare class Interceptor extends Artifact implements SimpleArtifact {
  constructor(basePath: string, project: Project);
  static from(filePath: string, role: string, project: Project): Interceptor;
}

export declare const Interceptor: SimpleArtifactConstructor;
