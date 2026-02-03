import { RcFile } from './rc-file';
import { RuleConfig } from './rule-config';
import { ArtifactRegistry, RuleRegistry, CustomRuleRegistry, PolicyRegistry } from './registry/index';

export declare class Config {
  constructor(
    rcFile: RcFile,
    artifacts: ArtifactRegistry,
    rules: RuleRegistry,
    customRules: CustomRuleRegistry,
    customPolicies: PolicyRegistry
  );

  static from(cwd?: string): Promise<Config>;

  get srcDir(): string;
  get tsConfigPath(): string;
  get artifactDefinitions(): ArtifactRegistry;
  get customRules(): any[];
  get customPolicies(): any[];

  ruleConfig(ruleName: string): RuleConfig;
}
