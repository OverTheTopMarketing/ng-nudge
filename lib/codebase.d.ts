import { Project } from 'ts-morph';
import { Config } from './config/index.js';
import { Artifact } from './artifact/index.js';
import { Violation } from './violation';

export interface Policy {
  applies(artifact: Artifact): boolean;
  violations(artifact: Artifact): Violation[];
}

export { Violation };

export declare class Codebase {
  constructor(config: Config);

  get policies(): Policy[];
  get config(): Config;

  artifacts(): Promise<Artifact[]>;
}
