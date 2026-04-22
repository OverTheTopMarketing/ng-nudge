export class InterfaceApi {
    properties;

    constructor(properties) {
    this.properties = properties;
  }

    hasInput(name) {
    return this.properties.has(name);
  }

    hasOutput(name) {
    return this.properties.has(name);
  }

    static from(filePath, project) {
    const sourceFile = project.getSourceFile(filePath);
    if (!sourceFile) return null;

    const interfaces = sourceFile.getInterfaces();
    if (interfaces.length !== 1) {
      throw new Error(
        `Expected exactly 1 interface in ${filePath}, found ${interfaces.length}`,
      );
    }
    const [iface] = interfaces;

    const properties = new Set();
    for (const prop of iface.getProperties()) {
      properties.add(prop.getName());
    }

    return new InterfaceApi(properties);
  }
}
