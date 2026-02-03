import type { RcFile } from '../rc-file';

/**
 * Common registry interface - knows how to build itself from config.
 */
export interface Registry {
  [Symbol.iterator](): IterableIterator<any>;
}

/**
 * Map-based registry (ArtifactRegistry, RuleRegistry).
 */
export interface MapRegistry<K, V> extends Registry {
  get(key: K): V | undefined;
  [Symbol.iterator](): IterableIterator<[K, V]>;
}

/**
 * Collection-based registry (PolicyRegistry, CustomRuleRegistry).
 */
export interface CollectionRegistry<T> extends Registry {
  all(): T[];
  [Symbol.iterator](): IterableIterator<T>;
}

/**
 * Constructor interface for registries with static from().
 */
export interface RegistryConstructor<T extends Registry> {
  from(rcFile: RcFile): Promise<T>;
  new (...args: any[]): T;
}
