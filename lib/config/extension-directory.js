import { existsSync, readdirSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';

export class ExtensionDirectory {
  #path;
  #suffix;

    constructor(path, suffix) {
    this.#path = path;
    this.#suffix = suffix;
  }

    get exists() {
    return existsSync(this.#path);
  }

    get files() {
    if (!this.exists) return [];
    return readdirSync(this.#path).filter(f => f.endsWith(this.#suffix));
  }

    async modules() {
    const result = new Map();
    for (const file of this.files) {
      const name = file.replace(this.#suffix, '');
      const modulePath = pathToFileURL(join(this.#path, file)).href;
      const module = await import(modulePath);
      const exported = module.default || module[Object.keys(module)[0]];
      result.set(name, exported);
    }
    return result;
  }
}
