import { Artifact } from '../artifact/artifact';
import { Config } from '../config/config';
import { Violation } from '../violation';
import { ErrorSeverity, WarningSeverity } from '../severity';

export declare class Rule {
  static name: string;
  static defaultSeverity: ErrorSeverity | WarningSeverity;

  constructor(artifact: Artifact, config: Config);

  get artifact(): Artifact;
  get severity(): ErrorSeverity | WarningSeverity;

  violation(message: string): Violation;
  check(): Violation[];
  get violations(): Violation[];
}
