/**
 * Shape of rc.json data.
 */
export interface RcData {
  srcDir?: string;
  tsConfig?: string;
  artifacts?: Record<string, RcArtifactData>;
  rules?: Record<string, RcRuleData>;
}

export interface RcArtifactData {
  pattern?: string;
  expects?: string[];
}

export interface RcRuleData {
  enabled?: boolean;
  severity?: 'error' | 'warning';
}

export declare class RcFile {
  constructor(data: RcData, cwd: string);

  static from(cwd?: string): RcFile;

  get srcDir(): string;
  get tsConfigPath(): string;
  get configDir(): string;
  get artifacts(): Record<string, RcArtifactData>;
  get rules(): Record<string, RcRuleData>;
}
