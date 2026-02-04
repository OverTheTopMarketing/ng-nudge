import { NgNudgeConfiguration } from './rc-schema';

export type RcData = NgNudgeConfiguration;
export type RcArtifactData = NonNullable<NgNudgeConfiguration['artifacts']>[string];
export type RcRuleData = NonNullable<NgNudgeConfiguration['rules']>[string];
export type RcOptions = NonNullable<NgNudgeConfiguration['options']>;

export declare class RcFile {
  constructor(data: RcData, cwd: string);

  static from(cwd?: string): RcFile;

  get srcDir(): string;
  get tsConfigPath(): string;
  get configDir(): string;
  get artifacts(): Record<string, RcArtifactData>;
  get rules(): Record<string, RcRuleData>;
  get options(): RcOptions;
}
