import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { SimpleArtifact, SimpleArtifactConstructor } from './types';

export declare class Directive extends Artifact implements SimpleArtifact {
  constructor(basePath: string, project: Project);
  static from(filePath: string, role: string, project: Project): Directive;
}

export declare const Directive: SimpleArtifactConstructor;
