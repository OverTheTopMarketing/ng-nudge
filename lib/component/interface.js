export class Interface {
  /** @type {import('./component.js').Component} */
  #component;

  /**
   * @param {import('./component.js').Component} component
   */
  constructor(component) {
    this.#component = component;
  }

  /** @returns {string} */
  get path() { return this.#component.interfacePath; }

  /** @returns {boolean} */
  get exists() { 
    return !!this.#component.project.getSourceFile(this.path);
  }
}
