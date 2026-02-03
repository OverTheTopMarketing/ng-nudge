import { ComponentApi } from './api.js';

export class ComponentClass {
  /** @type {import('./component.js').Component} */
  #component;

  /**
   * @param {import('./component.js').Component} component
   */
  constructor(component) {
    this.#component = component;
  }

  /** @returns {string} */
  get path() { return this.#component.classPath; }

  /** @returns {boolean} */
  get exists() { 
    return !!this.#component.project.getSourceFile(this.path);
  }

  /** @returns {ComponentApi|null} */
  get api() {
    return ComponentApi.from(this.path, this.#component.project);
  }
}
