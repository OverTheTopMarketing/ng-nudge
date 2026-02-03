import { Node, Project } from 'ts-morph';
import { existsSync } from 'fs';

export class ComponentApi {
    inputs;
    outputs;

    constructor(inputs, outputs) {
    this.inputs = inputs;
    this.outputs = outputs;
  }

    static from(filePath, project) {
    if (!existsSync(filePath)) return null;

    const sourceFile = project.addSourceFileAtPath(filePath);
    const classes = sourceFile.getClasses();
    if (classes.length === 0) return null;

    const componentClass = classes.find(c => c.getDecorator('Component') !== undefined);
    if (!componentClass) return null;

        const inputs = new Map();
        const outputs = new Map();

    for (const prop of componentClass.getProperties()) {
      const name = prop.getName();
      if (name.startsWith('#')) continue;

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

    return new ComponentApi(inputs, outputs);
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
