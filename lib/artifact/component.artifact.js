import { Artifact } from './artifact.js';
import { Spec } from './spec.js';
import { ComponentClass } from './component/component-class.js';
import { Stub } from './component/stub.js';
import { Interface } from './component/interface.js';
import { existsSync } from 'fs';

export class Component extends Artifact {
    #class;
    #stub;
    #interface;
    #spec;

    static get expects() {
    return [Spec, Stub, Interface];
  }

    constructor(basePath, project) {
    super(basePath, 'component', project);
  }

    static from(filePath, _role, project) {
    const basePath = filePath.replace(/\.component\.ts$/, '');
    return new Component(basePath, project);
  }

    get stubPath() {
    return `${this.basePath}.component.stub.ts`;
  }

    get interfacePath() {
    return `${this.basePath}.component.i.d.ts`;
  }

    get cssPath() {
    return `${this.basePath}.component.css`;
  }

    get scssPath() {
    return `${this.basePath}.component.scss`;
  }

    get class() {
    if (!this.#class) {
      this.#class = new ComponentClass(this);
    }
    return this.#class;
  }

    get stub() {
    if (!this.#stub) {
      this.#stub = new Stub(this);
    }
    return this.#stub;
  }

    get interface() {
    if (!this.#interface) {
      this.#interface = new Interface(this);
    }
    return this.#interface;
  }

    get spec() {
    if (!this.#spec) {
      this.#spec = new Spec(this, this.class);
    }
    return this.#spec;
  }

    get hasCss() {
    return existsSync(this.cssPath);
  }

    get hasScss() {
    return existsSync(this.scssPath);
  }
}
