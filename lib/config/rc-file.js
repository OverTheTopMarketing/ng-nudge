import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';

export class RcFile {
  #data;
  #cwd;

    constructor(data, cwd) {
    this.#data = data;
    this.#cwd = cwd;
  }

    static from(cwd = process.cwd()) {
    const path = join(cwd, '.config', 'ng-nudge', 'rc.json');
    if (!existsSync(path)) {
      return new RcFile({}, cwd);
    }
    const content = readFileSync(path, 'utf8');
    return new RcFile(JSON.parse(content), cwd);
  }

    get srcDir() {
    return this.#data.srcDir
      ? resolve(this.#cwd, this.#data.srcDir)
      : resolve(this.#cwd, 'src');
  }

    get tsConfigPath() {
    return this.#data.tsConfig
      ? resolve(this.#cwd, this.#data.tsConfig)
      : resolve(this.#cwd, 'tsconfig.json');
  }

    get configDir() {
    return join(this.#cwd, '.config', 'ng-nudge');
  }

    get artifacts() {
    return this.#data.artifacts || {};
  }

    get rules() {
    return this.#data.rules || {};
  }

  get options() {
    return this.#data.options || {};
  }
}
