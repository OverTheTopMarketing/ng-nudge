import { Artifact } from './artifact.js';
import { Spec } from './spec.js';
import { ComponentClass } from './component/component-class.js';
import { Stub } from './component/stub.js';
import { Interface } from './component/interface.js';
import { existsSync } from 'fs';

/**
 * Angular Component artifact.
 * Extends Artifact with Component-specific behavior: stub, interface, styles.
 */
export class Component extends Artifact {
  /** @type {ComponentClass|undefined} */
  #class;
  /** @type {Stub|undefined} */
  #stub;
  /** @type {Interface|undefined} */
  #interface;
  /** @type {Spec|undefined} */
  #spec;

  /** @returns {typeof import('./artifact-file.js').ArtifactFile[]} */
  static get expects() {
    return [Spec, Stub, Interface];
  }

  /**
   * @param {string} basePath
   * @param {import('ts-morph').Project} project
   */
  constructor(basePath, project) {
    super(basePath, 'component', project);
  }

  /**
   * Factory method to create a Component from a file path.
   * @param {string} filePath
   * @param {string} _role - Ignored, always 'component'
   * @param {import('ts-morph').Project} project
   * @returns {Component}
   */
  static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.component\.ts$/, '');
    return new Component(basePath, project);
  }

  /** @returns {string} */
  get stubPath() {
    return `${this.basePath}.component.stub.ts`;
  }

  /** @returns {string} */
  get interfacePath() {
    return `${this.basePath}.component.i.d.ts`;
  }

  /** @returns {string} */
  get cssPath() {
    return `${this.basePath}.component.css`;
  }

  /** @returns {string} */
  get scssPath() {
    return `${this.basePath}.component.scss`;
  }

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

  /** @returns {Spec} */
  get spec() {
    if (!this.#spec) {
      this.#spec = new Spec(this, this.class);
    }
    return this.#spec;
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
