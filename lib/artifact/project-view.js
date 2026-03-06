import { resolve } from 'path';

export function createProjectView(project, srcDir) {
  return new Proxy(project, {
    get(target, prop, receiver) {
      if (prop === 'getSourceFile') {
        return (relativePath) => target.getSourceFile(resolve(srcDir, relativePath));
      }
      if (prop === 'addSourceFileAtPath') {
        return (relativePath) => target.addSourceFileAtPath(resolve(srcDir, relativePath));
      }
      return Reflect.get(target, prop, receiver);
    },
  });
}
