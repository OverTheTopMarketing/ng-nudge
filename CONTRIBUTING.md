# Contributing to ng-nudge

## Code Style

### JavaScript

- Use native ES modules (`"type": "module"` in package.json)
- Use `.js` extension for library files
- Use JSDoc for type annotations instead of TypeScript
- Use private class fields (`#field`) for encapsulation
- Use getters for query-only properties (no side effects, no arguments)
- Use methods for operations with side effects or arguments

### Naming

- Classes: PascalCase (`ComponentClass`, `StubMatchesComponent`)
- Files: kebab-case (`stub-matches-component.rule.js`)
- Policies: `has-*.policy.js` in `lib/policy/`
- Rules: `*.rule.js` in `lib/rule/`

### Architecture

ng-nudge uses a policy/rule pattern:

**Codebase** finds all components in the target project.

**Policies** decide when rules apply. A policy has:
- `applies(component)` — returns true if this policy applies
- `rules(component)` — returns rule instances to evaluate
- `violations(component)` — returns all violations from applicable rules

**Rules** check specific conditions. A rule has:
- `get violations` — getter that returns an array of Violations

**Violations** are value objects with:
- `componentName` — the component that failed
- `message` — what went wrong
- `severity` — Error or Warning

### Adding a new rule

1. Create `lib/rule/my-rule.rule.js`:

```javascript
import { Violation } from '../violation.js';

export class MyRule {
  #component;

  constructor(component) {
    this.#component = component;
  }

  get violations() {
    if (somethingWrong) {
      return [new Violation(this.#component.name, 'what went wrong')];
    }
    return [];
  }
}
```

2. Add the rule to a policy in `lib/policy/`.

### Adding a new policy

1. Create `lib/policy/my-condition.policy.js`:

```javascript
import { MyRule } from '../rule/my-rule.rule.js';

export class MyCondition {
  applies(component) {
    return component.someCondition;
  }

  rules(component) {
    return [new MyRule(component)];
  }

  violations(component) {
    if (!this.applies(component)) return [];
    return this.rules(component).flatMap(r => r.violations);
  }
}
```

2. Register it in `lib/codebase.js`.

## Testing

Run from an Angular project directory:

```bash
/path/to/ng-nudge/bin/ng-nudge
```

## Commits

Write clear commit messages. One logical change per commit.
