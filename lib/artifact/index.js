export { ArtifactFile } from './artifact-file.js';
export { Artifact } from './artifact.js';
export { Spec } from './spec.js';
export { Component } from './component.artifact.js';
export { ComponentClass } from './component/component-class.js';
export { Stub } from './component/stub.js';
export { Interface } from './component/interface.js';
export { Directive } from './directive.artifact.js';
export { Pipe } from './pipe.artifact.js';
export { Service } from './service.artifact.js';
export { Guard } from './guard.artifact.js';
export { Resolver } from './resolver.artifact.js';
export { Interceptor } from './interceptor.artifact.js';
export { ComponentApi } from './api.js';

/**
 * Built-in artifact types.
 * Maps role name to class constructor.
 */
import { Component } from './component.artifact.js';
import { Directive } from './directive.artifact.js';
import { Pipe } from './pipe.artifact.js';
import { Service } from './service.artifact.js';
import { Guard } from './guard.artifact.js';
import { Resolver } from './resolver.artifact.js';
import { Interceptor } from './interceptor.artifact.js';

export const BuiltInArtifacts = {
  component: Component,
  directive: Directive,
  pipe: Pipe,
  service: Service,
  guard: Guard,
  resolver: Resolver,
  interceptor: Interceptor,
};
