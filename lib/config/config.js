import { RcFile } from './rc-file.js';
import { ArtifactRegistry, RuleRegistry, CustomRuleRegistry, PolicyRegistry } from './registry/index.js';

export class Config {
  #rcFile;
  #artifacts;
  #rules;
  #customRules;
  #customPolicies;

    constructor(rcFile, artifacts, rules, customRules, customPolicies) {
    this.#rcFile = rcFile;
    this.#artifacts = artifacts;
    this.#rules = rules;
    this.#customRules = customRules;
    this.#customPolicies = customPolicies;
  }

    static async from(cwd = process.cwd()) {
    const rcFile = RcFile.from(cwd);

    const [artifacts, rules, customRules, customPolicies] = await Promise.all([
      ArtifactRegistry.from(rcFile),
      RuleRegistry.from(rcFile),
      CustomRuleRegistry.from(rcFile),
      PolicyRegistry.from(rcFile),
    ]);

    return new Config(rcFile, artifacts, rules, customRules, customPolicies);
  }

    get srcDir() {
    return this.#rcFile.srcDir;
  }

    get tsConfigPath() {
    return this.#rcFile.tsConfigPath;
  }

    get artifactDefinitions() {
    return this.#artifacts;
  }

    get customRules() {
    return this.#customRules.all();
  }

    get customPolicies() {
    return this.#customPolicies.all();
  }

    ruleConfig(ruleName) {
    return this.#rules.get(ruleName);
  }
}
