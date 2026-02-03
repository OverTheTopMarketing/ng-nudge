import { Project } from 'ts-morph';
import { existsSync } from 'fs';
import { ComponentClass } from './class.js';
import { Stub } from './stub.js';
import { Interface } from './interface.js';

export class Component {
  /** @type {string} */
  #basePath;
  /** @type {Project} */
  #project;
  /** @type {ComponentClass|undefined} */
  #class;
  /** @type {Stub|undefined} */
  #stub;
  /** @type {Interface|undefined} */
  #interface;

  /**
   * @param {string} componentPath
   * @param {Project} project
   */
  constructor(componentPath, project) {
    this.#basePath = componentPath.replace('.component.ts', '');
    this.#project = project;
  }

  /** @returns {string} */
  get name() {
    return this.#basePath.split('/').pop() ?? 'unknown';
  }

  /** @returns {Project} */
  get project() { return this.#project; }

  /** @returns {string} */
  get classPath() { return `${this.#basePath}.component.ts`; }
  /** @returns {string} */
  get stubPath() { return `${this.#basePath}.component.stub.ts`; }
  /** @returns {string} */
  get interfacePath() { return `${this.#basePath}.component.i.d.ts`; }
  /** @returns {string} */
  get cssPath() { return `${this.#basePath}.component.css`; }
  /** @returns {string} */
  get scssPath() { return `${this.#basePath}.component.scss`; }

  /** @returns {ComponentClass} */
  get class() {
    if (!this.#class) {
      this.#class = new ComponentClass(this);
    }
    return this.#class;
  }

  /** @returns {Stub} */
  get stub() {
    if (!this.#stub) {
      this.#stub = new Stub(this);
    }
    return this.#stub;
  }

  /** @returns {Interface} */
  get interface() {
    if (!this.#interface) {
      this.#interface = new Interface(this);
    }
    return this.#interface;
  }

  /** @returns {boolean} */
  get hasCss() {
    return existsSync(this.cssPath);
  }

  /** @returns {boolean} */
  get hasScss() {
    return existsSync(this.scssPath);
  }
}
