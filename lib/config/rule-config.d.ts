export interface RuleConfigOptions {
  enabled?: boolean;
  severity?: 'error' | 'warning';
}

export declare class RuleConfig {
  constructor(options: RuleConfigOptions);

  static fromRc(data: object): RuleConfig;
  static default(): RuleConfig;

  get enabled(): boolean;
  get severity(): 'error' | 'warning';
}
