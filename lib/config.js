import { resolve, join } from 'path';
import { existsSync, readFileSync, readdirSync } from 'fs';
import { pathToFileURL } from 'url';
import { Artifact, BuiltInArtifacts, Spec } from './artifact/index.js';

/**
 * Configuration for ng-nudge.
 * Loads from .config/ng-nudge/rc.json and auto-discovers custom extensions.
 */
export class Config {
  /** @type {string} */
  #srcDir;
  /** @type {string} */
  #tsConfigPath;
  /** @type {Map<string, { pattern: string, expects: string[], class?: typeof Artifact }>} */
  #artifactDefs = new Map();
  /** @type {Map<string, { enabled: boolean, severity: string }>} */
  #ruleConfigs = new Map();
  /** @type {any[]} */
  #customRules = [];
  /** @type {any[]} */
  #customPolicies = [];

  /**
   * @param {object} options
   * @param {string} options.srcDir
   * @param {string} options.tsConfigPath
   */
  constructor({ srcDir, tsConfigPath }) {
    this.#srcDir = srcDir;
    this.#tsConfigPath = tsConfigPath;

    // Register built-in artifacts with class defaults
    for (const [role, ArtifactClass] of Object.entries(BuiltInArtifacts)) {
      this.#artifactDefs.set(role, {
        pattern: `**/*.${role}.ts`,
        expects: ArtifactClass.expects,  // Use class static default
        class: ArtifactClass,
      });
    }
  }

  /**
   * Load configuration from .config/ng-nudge/ directory.
   * @param {string} [cwd]
   * @returns {Promise<Config>}
   */
  static async load(cwd = process.cwd()) {
    const configDir = join(cwd, '.config', 'ng-nudge');
    const rcPath = join(configDir, 'rc.json');

    // Default values
    let srcDir = resolve(cwd, 'src');
    let tsConfigPath = resolve(cwd, 'tsconfig.json');
    let rcData = {};

    // Load rc.json if it exists
    if (existsSync(rcPath)) {
      const content = readFileSync(rcPath, 'utf8');
      rcData = JSON.parse(content);
      if (rcData.srcDir) {
        srcDir = resolve(cwd, rcData.srcDir);
      }
      if (rcData.tsConfig) {
        tsConfigPath = resolve(cwd, rcData.tsConfig);
      }
    }

    const config = new Config({ srcDir, tsConfigPath });

    // Apply rc.json artifact overrides
    if (rcData.artifacts) {
      for (const [role, def] of Object.entries(rcData.artifacts)) {
        const existing = config.#artifactDefs.get(role);
        if (existing) {
          // Override existing built-in
          config.#artifactDefs.set(role, {
            ...existing,
            pattern: def.pattern || existing.pattern,
            expects: def.expects || existing.expects,
          });
        } else {
          // New custom artifact
          config.#artifactDefs.set(role, {
            pattern: def.pattern || `**/*.${role}.ts`,
            expects: def.expects || [Spec],
            class: Artifact,
          });
        }
      }
    }

    // Configure rules from rc.json
    if (rcData.rules) {
      for (const [ruleName, ruleConfig] of Object.entries(rcData.rules)) {
        config.#ruleConfigs.set(ruleName, {
          enabled: ruleConfig.enabled !== false,
          severity: ruleConfig.severity || 'error',
        });
      }
    }

    // Auto-load custom artifacts from .config/ng-nudge/artifacts/*.js
    const artifactsDir = join(configDir, 'artifacts');
    if (existsSync(artifactsDir)) {
      const files = readdirSync(artifactsDir).filter(f => f.endsWith('.artifact.js'));
      for (const file of files) {
        const role = file.replace('.artifact.js', '');
        const modulePath = pathToFileURL(join(artifactsDir, file)).href;
        const module = await import(modulePath);
        const ArtifactClass = module.default || module[Object.keys(module)[0]];
        if (config.#artifactDefs.has(role)) {
          config.#artifactDefs.get(role).class = ArtifactClass;
        } else {
          config.#artifactDefs.set(role, {
            pattern: `**/*.${role}.ts`,
            expects: ['spec'],
            class: ArtifactClass,
          });
        }
      }
    }

    // Auto-load custom rules from .config/ng-nudge/rules/*.js
    const rulesDir = join(configDir, 'rules');
    if (existsSync(rulesDir)) {
      const files = readdirSync(rulesDir).filter(f => f.endsWith('.rule.js'));
      for (const file of files) {
        const modulePath = pathToFileURL(join(rulesDir, file)).href;
        const module = await import(modulePath);
        const RuleClass = module.default || module[Object.keys(module)[0]];
        config.#customRules.push(RuleClass);
      }
    }

    // Auto-load custom policies from .config/ng-nudge/policies/*.js
    const policiesDir = join(configDir, 'policies');
    if (existsSync(policiesDir)) {
      const files = readdirSync(policiesDir).filter(f => f.endsWith('.policy.js'));
      for (const file of files) {
        const modulePath = pathToFileURL(join(policiesDir, file)).href;
        const module = await import(modulePath);
        const PolicyClass = module.default || module[Object.keys(module)[0]];
        config.#customPolicies.push(new PolicyClass());
      }
    }

    return config;
  }

  /** @returns {string} */
  get srcDir() {
    return this.#srcDir;
  }

  /** @returns {string} */
  get tsConfigPath() {
    return this.#tsConfigPath;
  }

  /** @returns {Map<string, { pattern: string, expects: string[], class?: typeof Artifact }>} */
  get artifactDefinitions() {
    return this.#artifactDefs;
  }

  /** @returns {Map<string, { enabled: boolean, severity: string }>} */
  get ruleConfigs() {
    return this.#ruleConfigs;
  }

  /** @returns {any[]} */
  get customRules() {
    return this.#customRules;
  }

  /** @returns {any[]} */
  get customPolicies() {
    return this.#customPolicies;
  }

  /**
   * Get rule configuration.
   * @param {string} ruleName
   * @returns {{ enabled: boolean, severity: string }}
   */
  getRuleConfig(ruleName) {
    return this.#ruleConfigs.get(ruleName) || { enabled: true, severity: 'error' };
  }
}
