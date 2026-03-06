export interface WithCommentConfig {
  maxSeverity: 'warning' | 'error';
  matching?: string;
}

export interface RuleConfigOptions {
  enabled?: boolean;
  severity?: 'error' | 'warning';
  withComment?: boolean | string | WithCommentConfig;
}

export declare class RuleConfig {
  constructor(options: RuleConfigOptions);

  static fromRc(data: object): RuleConfig;
  static default(): RuleConfig;

  get enabled(): boolean;
  get severity(): 'error' | 'warning';
  get withComment(): boolean | string | WithCommentConfig | undefined;
}
