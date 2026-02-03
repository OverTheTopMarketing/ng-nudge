import { Node, Project } from 'ts-morph';
import { existsSync } from 'fs';

export class ComponentApi {
  /** @type {Map<string, string>} */
  inputs;
  /** @type {Map<string, string>} */
  outputs;

  /**
   * @param {Map<string, string>} inputs
   * @param {Map<string, string>} outputs
   */
  constructor(inputs, outputs) {
    this.inputs = inputs;
    this.outputs = outputs;
  }

  /**
   * @param {string} filePath
   * @param {Project} project
   * @returns {ComponentApi|null}
   */
  static from(filePath, project) {
    if (!existsSync(filePath)) return null;

    const sourceFile = project.addSourceFileAtPath(filePath);
    const classes = sourceFile.getClasses();
    if (classes.length === 0) return null;

    const componentClass = classes.find(c => c.getDecorator('Component') !== undefined);
    if (!componentClass) return null;

    /** @type {Map<string, string>} */
    const inputs = new Map();
    /** @type {Map<string, string>} */
    const outputs = new Map();

    for (const prop of componentClass.getProperties()) {
      const name = prop.getName();
      if (name.startsWith('#')) continue;

      const initializer = prop.getInitializer();
      if (!initializer) continue;

      if (ComponentApi.#isInputCall(initializer)) {
        inputs.set(name, ComponentApi.#extractType(initializer));
      } else if (ComponentApi.#isOutputCall(initializer)) {
        outputs.set(name, ComponentApi.#extractType(initializer));
      } else if (prop.getDecorator('Input')) {
        inputs.set(name, prop.getType().getText());
      } else if (prop.getDecorator('Output')) {
        outputs.set(name, prop.getType().getText());
      }
    }

    return new ComponentApi(inputs, outputs);
  }

  /**
   * @param {Node} node
   * @returns {boolean}
   */
  static #isInputCall(node) {
    if (!Node.isCallExpression(node)) return false;
    const expression = node.getExpression();
    if (Node.isIdentifier(expression) && expression.getText() === 'input') return true;
    if (Node.isPropertyAccessExpression(expression)) {
      const obj = expression.getExpression();
      if (Node.isIdentifier(obj) && obj.getText() === 'input') return true;
    }
    return false;
  }

  /**
   * @param {Node} node
   * @returns {boolean}
   */
  static #isOutputCall(node) {
    if (!Node.isCallExpression(node)) return false;
    const expression = node.getExpression();
    return Node.isIdentifier(expression) && expression.getText() === 'output';
  }

  /**
   * @param {import('ts-morph').CallExpression} callExpr
   * @returns {string}
   */
  static #extractType(callExpr) {
    const typeArgs = callExpr.getTypeArguments();
    if (typeArgs.length > 0) return typeArgs[0].getText();
    const args = callExpr.getArguments();
    if (args.length > 0) return args[0].getType().getText();
    return 'unknown';
  }
}
