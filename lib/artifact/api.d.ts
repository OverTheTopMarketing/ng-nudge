import { Project } from 'ts-morph';

export declare class ComponentApi {
  inputs: Map<string, string>;
  outputs: Map<string, string>;

  constructor(inputs: Map<string, string>, outputs: Map<string, string>);

  static from(filePath: string, project: Project): ComponentApi | null;
}
