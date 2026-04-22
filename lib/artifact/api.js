import { Node } from 'ts-morph';
import { MissingMember } from './missing-member.js';

export class ComponentApi {
    inputs;
    outputs;

    constructor(inputs, outputs) {
    this.inputs = inputs;
    this.outputs = outputs;
  }

    hasInput(name) {
    return this.inputs.has(name);
  }

    hasOutput(name) {
    return this.outputs.has(name);
  }

  membersMissingFrom(other) {
    const missingInputs = [...this.inputs.keys()]
      .filter((name) => !other.hasInput(name))
      .map((name) => new MissingMember('input', name));
    const missingOutputs = [...this.outputs.keys()]
      .filter((name) => !other.hasOutput(name))
      .map((name) => new MissingMember('output', name));
    return missingInputs.concat(missingOutputs);
  }

    static from(filePath, project) {
    const sourceFile = project.getSourceFile(filePath);
    if (!sourceFile) return null;
    const classes = sourceFile.getClasses();
    if (classes.length === 0) return null;

    const componentClass = classes.find(c => c.getDecorator('Component') !== undefined);
    if (!componentClass) return null;

        const inputs = new Map();
        const outputs = new Map();

    let current = componentClass;
    while (current) {
      ComponentApi.#collectProperties(current, inputs, outputs);
      current = current.getBaseClass();
    }

    return new ComponentApi(inputs, outputs);
  }

    static #collectProperties(cls, inputs, outputs) {
    for (const prop of cls.getProperties()) {
      const name = prop.getName();
      if (name.startsWith('#')) continue;
      if (inputs.has(name) || outputs.has(name)) continue;

      const initializer = prop.getInitializer();
      if (!initializer) continue;

      if (ComponentApi.#isInputCall(initializer) && Node.isCallExpression(initializer)) {
        inputs.set(name, ComponentApi.#extractType(initializer));
      } else if (ComponentApi.#isOutputCall(initializer) && Node.isCallExpression(initializer)) {
        outputs.set(name, ComponentApi.#extractType(initializer));
      } else if (prop.getDecorator('Input')) {
        inputs.set(name, prop.getType().getText());
      } else if (prop.getDecorator('Output')) {
        outputs.set(name, prop.getType().getText());
      }
    }
  }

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

    static #isOutputCall(node) {
    if (!Node.isCallExpression(node)) return false;
    const expression = node.getExpression();
    return Node.isIdentifier(expression) && expression.getText() === 'output';
  }

    static #extractType(callExpr) {
    const typeArgs = callExpr.getTypeArguments();
    if (typeArgs.length > 0) return typeArgs[0].getText();
    const args = callExpr.getArguments();
    if (args.length > 0) return args[0].getType().getText();
    return 'unknown';
  }
}
