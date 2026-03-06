# Contributing to ng-nudge

## Code Style

### JavaScript + TypeScript Declarations

- Use native ES modules (`"type": "module"` in package.json)
- Use `.js` extension for library files
- Use `.d.ts` sidecar files for type declarations (adjacent to `.js` files)
- Use private class fields (`#field`) for encapsulation
- Use getters for query-only properties (no side effects, no arguments)
- Use methods for operations with side effects or arguments

### Type System

Each `.js` file has a corresponding `.d.ts` sidecar file:

```
lib/
├── codebase.js
├── codebase.d.ts      ← Types for codebase.js
├── violation.js
├── violation.d.ts     ← Types for violation.js
└── rule/
    ├── types.d.ts     ← Shared Rule interface
    ├── spec-exists.rule.js
    └── spec-exists.rule.d.ts
```

**Shared interfaces** live in `types.d.ts`:
- `lib/rule/types.d.ts` — `Rule` interface
- `lib/policy/types.d.ts` — `Policy<T>` interface (defaults to `Artifact`)
- `lib/config/registry/types.d.ts` — `Registry`, `MapRegistry`, `CollectionRegistry`

**Concrete classes** use `implements Interface {}`:

```typescript
// lib/rule/spec-exists.rule.d.ts
import { Rule } from './types';

export declare class SpecExists implements Rule {}
```

Run `npm run typecheck` to verify types.

### Naming

- Classes: PascalCase (`ComponentClass`, `StubMatchesComponent`)
- Files: kebab-case (`stub-matches-component.rule.js`)
- Policies: `has-*.policy.js` in `lib/policy/`
- Rules: `*.rule.js` in `lib/rule/`

### Architecture

ng-nudge uses a policy/rule pattern:

**Codebase** finds all artifacts in the target project.

**Policies** decide when rules apply. The `Policy<T>` interface accepts a type parameter for its subject. Most policies use the default (`Policy<Artifact>`):
- `applies(subject)` — returns true if this policy applies
- `rules(subject)` — returns rule instances to evaluate
- `violations(subject)` — returns all violations from applicable rules

Some policies operate on the codebase as a whole rather than on individual artifacts. These implement `Policy<Codebase>` (e.g., `HasDebt`).

**Rules** check specific conditions. A rule has:
- `get violations` — getter that returns an array of Violations

**Violations** are value objects with:
- `subject` — the artifact (or other `ViolationSubject`) that failed
- `message` — what went wrong
- `severity` — Error or Warning

### Adding a new rule

1. Create `lib/rule/my-rule.rule.js`:

```javascript
import { Violation } from '../violation.js';

export class MyRule {
  #artifact;

  constructor(artifact) {
    this.#artifact = artifact;
  }

  get violations() {
    if (somethingWrong) {
      return [new Violation(this.#artifact, 'what went wrong')];
    }
    return [];
  }
}
```

2. Create `lib/rule/my-rule.rule.d.ts`:

```typescript
import { Rule } from './types';

export declare class MyRule implements Rule {}
```

3. Add the rule to a policy in `lib/policy/`.

Some rules operate on non-artifact subjects. For example, `HasDebtRule` takes `(debt, config)` rather than `(artifact)`. These rules still implement the `Rule` interface (`get violations` returning `Violation[]`).

### Adding a new policy

1. Create `lib/policy/my-condition.policy.js`:

```javascript
import { MyRule } from '../rule/my-rule.rule.js';

export class MyCondition {
  applies(artifact) {
    return artifact.someCondition;
  }

  rules(artifact) {
    return [new MyRule(artifact)];
  }

  violations(artifact) {
    if (!this.applies(artifact)) return [];
    return this.rules(artifact).flatMap(r => r.violations);
  }
}
```

2. Create `lib/policy/my-condition.policy.d.ts`:

```typescript
import { Policy } from './types';

export declare class MyCondition implements Policy {}
```

3. Register it in `lib/codebase.js`.

For codebase-level policies, implement `Policy<Codebase>` instead:

```typescript
import { Policy } from './types';
import { Codebase } from '../codebase';

export declare class MyGlobalCheck implements Policy<Codebase> {}
```

## Testing

Run from an Angular project directory:

```bash
/path/to/ng-nudge/bin/ng-nudge
```

## Commits

Write clear commit messages. One logical change per commit.
