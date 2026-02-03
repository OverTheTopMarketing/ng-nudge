import { Project } from 'ts-morph';
import { Artifact } from './artifact';
import { ArtifactFile } from './artifact-file';
import { Spec } from './spec';
import { ComponentClass } from './component/component-class';
import { Stub } from './component/stub';
import { Interface } from './component/interface';

export declare class Component extends Artifact {
  static get expects(): (typeof ArtifactFile)[];

  constructor(basePath: string, project: Project);

  static from(filePath: string, _role: string, project: Project): Component;

  get stubPath(): string;
  get interfacePath(): string;
  get cssPath(): string;
  get scssPath(): string;
  get class(): ComponentClass;
  get stub(): Stub;
  get interface(): Interface;
  get spec(): Spec;
  get hasCss(): boolean;
  get hasScss(): boolean;
}
