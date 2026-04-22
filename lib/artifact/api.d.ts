import { Project } from 'ts-morph';
import { MissingMember } from './missing-member';

export declare class ComponentApi {
  inputs: Map<string, string>;
  outputs: Map<string, string>;

  constructor(inputs: Map<string, string>, outputs: Map<string, string>);

  hasInput(name: string): boolean;
  hasOutput(name: string): boolean;
  membersMissingFrom(other: { hasInput(name: string): boolean; hasOutput(name: string): boolean }): MissingMember[];

  static from(filePath: string, project: Project): ComponentApi | null;
}
