# Pillar B: Spec-CLI Reference

**"The Architect" - 자동화 도구**

> 개발자의 손을 덜어주는 핵심 엔진. '안전'과 '성능'을 최우선으로 한다.

## Installation

### Global Installation

```bash
npm install -g @sdd/cli

# Or with yarn
yarn global add @sdd/cli

# Or with pnpm
pnpm add -g @sdd/cli
```

### Local Installation (Project-specific)

```bash
npm install --save-dev @sdd/cli

# Then use with npx
npx sdd gen domains/user/profile
```

## Commands Overview

| Command | Description | Status |
|---------|-------------|--------|
| `sdd init` | Initialize S-SDD project structure | ✅ Ready |
| `sdd gen <path>` | Generate feature scaffolding | ✅ Ready |
| `sdd check` | Validate architecture and lint | ✅ Ready |
| `sdd sync <tree>` | Interactive migration tool | 🔄 Beta |
| `sdd analyze` | Analyze project structure | 📋 Planned |
| `sdd doctor` | Health check for S-SDD compliance | 📋 Planned |

---

## `sdd init` - Initialize Project

Create a new S-SDD project with standard structure and configuration.

### Usage

```bash
sdd init [project-name] [options]
```

### Arguments

- `project-name` (optional) - Name of the project directory. Defaults to current directory.

### Options

- `--typescript` - Use TypeScript (default)
- `--javascript` - Use JavaScript
- `--framework <name>` - Framework: `react`, `vue`, `svelte`, `solid`, `vanilla`
- `--package-manager <pm>` - Package manager: `npm`, `yarn`, `pnpm`, `bun`
- `--git` - Initialize git repository (default: true)
- `--install` - Install dependencies (default: true)

### Examples

```bash
# Create new project in current directory
sdd init

# Create new project with specific name
sdd init my-awesome-app

# Create React project with pnpm
sdd init my-app --framework react --package-manager pnpm

# Create Vue project without installing dependencies
sdd init my-vue-app --framework vue --no-install
```

### What It Does

1. Creates directory structure:
   ```
   project-name/
   ├── app/
   ├── domains/
   ├── shared/
   │   ├── ui/
   │   ├── lib/
   │   └── api/
   ├── .vscode/
   ├── .idea/
   ├── .cursorrules
   ├── package.json
   ├── tsconfig.json
   └── README.md
   ```

2. Installs IDE configurations (VS Code + JetBrains)
3. Sets up ESLint with S-SDD rules
4. Creates `.cursorrules` for AI assistance
5. Initializes git repository (if requested)

---

## `sdd gen` - Generate Feature

Generate a complete feature set following S-SDD conventions.

### Usage

```bash
sdd gen <path> [options]
```

### Arguments

- `<path>` - Feature path (e.g., `domains/user/profile` or `shared/ui/button`)

### Options

- `--spec` - Generate only `.spec.ts` file
- `--logic` - Generate only `.logic.ts` file
- `--ui` - Generate only `.ui.tsx` file
- `--page` - Generate only `.page.tsx` file
- `--full` - Generate all files (default)
- `--test` - Include test file
- `--storybook` - Include Storybook story
- `--template <name>` - Use custom template

### Examples

```bash
# Generate complete feature (all files)
sdd gen domains/user/authentication

# Generate only spec and logic
sdd gen domains/order/calculation --spec --logic

# Generate UI component with test and Storybook
sdd gen shared/ui/button --ui --test --storybook

# Generate page with custom template
sdd gen app/pages/dashboard --template admin-dashboard
```

### Generated Files

#### Full Feature Example

```bash
sdd gen domains/user/profile
```

Creates:
```
domains/user/profile/
├── profile.spec.ts       # Type definitions
├── profile.logic.ts      # Business logic
├── profile.ui.tsx        # UI component
├── profile.test.ts       # Unit tests
└── index.ts              # Public API
```

#### File Contents

**profile.spec.ts** (Contract)
```typescript
/**
 * User Profile Domain Types
 *
 * @module domains/user/profile
 */

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: Date;
}

export interface UserProfileViewModel {
  fullName: string;
  age: number;
  email: string;
  avatarUrl?: string;
}

export interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  email?: string;
}
```

**profile.logic.ts** (Implementation)
```typescript
/**
 * User Profile Business Logic
 *
 * @module domains/user/profile
 */

import type { User, UserProfileViewModel, UpdateProfileInput } from './profile.spec';

/**
 * Transform User entity to ViewModel for presentation
 */
export function transformToViewModel(user: User): UserProfileViewModel {
  return {
    fullName: formatFullName(user),
    age: calculateAge(user.birthDate),
    email: user.email,
  };
}

/**
 * Format user's full name
 */
export function formatFullName(user: Pick<User, 'firstName' | 'lastName'>): string {
  return `${user.firstName} ${user.lastName}`;
}

/**
 * Calculate user's age from birth date
 */
export function calculateAge(birthDate: Date): number {
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1;
  }

  return age;
}

/**
 * Validate profile update input
 */
export function validateProfileUpdate(input: UpdateProfileInput): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (input.email && !isValidEmail(input.email)) {
    errors.push('Invalid email format');
  }

  if (input.firstName && input.firstName.length < 2) {
    errors.push('First name must be at least 2 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

**profile.ui.tsx** (Presentation)
```typescript
/**
 * User Profile UI Components
 *
 * @module domains/user/profile
 */

import type { UserProfileViewModel } from './profile.spec';

interface UserProfileCardProps {
  profile: UserProfileViewModel;
  onEdit?: () => void;
}

/**
 * User Profile Card Component
 */
export function UserProfileCard({ profile, onEdit }: UserProfileCardProps) {
  return (
    <div className="user-profile-card">
      {profile.avatarUrl && (
        <img
          src={profile.avatarUrl}
          alt={profile.fullName}
          className="profile-avatar"
        />
      )}

      <div className="profile-info">
        <h2>{profile.fullName}</h2>
        <p>Age: {profile.age}</p>
        <p>Email: {profile.email}</p>
      </div>

      {onEdit && (
        <button onClick={onEdit} className="edit-button">
          Edit Profile
        </button>
      )}
    </div>
  );
}
```

**index.ts** (Public API)
```typescript
/**
 * User Profile Domain - Public API
 *
 * @module domains/user/profile
 */

// Types
export type { User, UserProfileViewModel, UpdateProfileInput } from './profile.spec';

// Logic
export {
  transformToViewModel,
  formatFullName,
  calculateAge,
  validateProfileUpdate,
} from './profile.logic';

// UI
export { UserProfileCard } from './profile.ui';
```

---

## `sdd check` - Architecture Validation

Validate architecture compliance and detect violations.

### Usage

```bash
sdd check [options]
```

### Options

- `--fix` - Automatically fix violations when possible
- `--staged` - Check only staged files (for pre-commit hooks)
- `--watch` - Watch mode for continuous validation
- `--report <format>` - Generate report: `json`, `html`, `markdown`
- `--severity <level>` - Minimum severity: `error`, `warning`, `info`

### Examples

```bash
# Check entire project
sdd check

# Check only staged files (pre-commit)
sdd check --staged

# Auto-fix violations
sdd check --fix

# Generate HTML report
sdd check --report html

# Watch mode for development
sdd check --watch
```

### Validation Rules

#### 1. Layer Violation Detection

```bash
❌ app/pages/dashboard.page.tsx (Line 15)
   → Contains business logic
   → Move to domains/dashboard/stats.logic.ts

❌ domains/order/checkout.logic.ts (Line 23)
   → Imports from domains/user/user.logic.ts
   → Use shared/api instead
```

#### 2. Naming Convention Validation

```bash
❌ domains/user/UserProfile.tsx
   → Invalid naming: should be user-profile.ui.tsx

❌ shared/utils/helpers.ts
   → Invalid naming: should be {feature-name}.logic.ts
```

#### 3. Dependency Analysis

```bash
❌ Circular dependency detected:
   domains/order/order.logic.ts
   → shared/api/order-api.ts
   → domains/order/order.spec.ts
   → domains/order/order.logic.ts
```

#### 4. Purity Validation

```bash
❌ domains/user/profile.logic.ts (Line 42)
   → Function 'saveProfile' has side effects
   → Pure functions only in .logic.ts
   → Move side effects to API layer
```

### Integration with CI/CD

#### Pre-commit Hook (Husky)

```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "sdd check --staged --severity error"
    }
  }
}
```

#### GitHub Actions

```yaml
# .github/workflows/sdd-check.yml
name: S-SDD Architecture Check

on: [push, pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx sdd check --report html
      - uses: actions/upload-artifact@v3
        with:
          name: sdd-report
          path: sdd-report.html
```

---

## `sdd sync` - Interactive Migration

Synchronize project structure with design tree specification.

### Usage

```bash
sdd sync <tree-file> [options]
```

### Arguments

- `<tree-file>` - Path to tree specification file (YAML or JSON)

### Options

- `--interactive` - Interactive mode with confirmation (default)
- `--auto` - Automatic mode (no confirmation)
- `--dry-run` - Show changes without applying
- `--preserve-git-history` - Use git mv for renames

### Examples

```bash
# Interactive sync
sdd sync design-tree.yaml

# Dry run to preview changes
sdd sync design-tree.yaml --dry-run

# Auto sync without confirmation
sdd sync design-tree.yaml --auto

# Preserve git history
sdd sync design-tree.yaml --preserve-git-history
```

### Tree Specification Format

#### YAML Format
```yaml
# design-tree.yaml
structure:
  domains:
    user:
      - authentication
      - profile
      - settings
    order:
      - creation
      - payment
      - history
  shared:
    ui:
      - button
      - input
      - modal
    lib:
      - date
      - string
      - number
```

#### JSON Format
```json
{
  "structure": {
    "domains": {
      "user": ["authentication", "profile", "settings"],
      "order": ["creation", "payment", "history"]
    },
    "shared": {
      "ui": ["button", "input", "modal"],
      "lib": ["date", "string", "number"]
    }
  }
}
```

### Interactive Mode

```bash
$ sdd sync design-tree.yaml

📊 Analyzing changes...

Changes to apply:
  ✨ CREATE domains/user/settings/
  📝 RENAME domains/user/refund.logic.ts → domains/user/return.logic.ts
  🗑️  DELETE domains/admin/

? Apply these changes? (Y/n) y

Processing changes:
  ✅ Created domains/user/settings/
  ⚠️  Detected: domains/user/refund.logic.ts → domains/user/return.logic.ts
     This looks like a rename. Preserve git history? (Y/n) y
  ✅ Renamed with git mv (history preserved)
  ⚠️  domains/admin/ will be deleted
     This directory contains 15 files. Are you sure? (y/N) n
  ⏭️  Skipped deletion of domains/admin/

✨ Sync completed with 2 changes applied, 1 skipped
```

---

## Configuration

### `.sddrc.json`

Project-level configuration file.

```json
{
  "version": "3.0",
  "rules": {
    "naming": {
      "convention": "kebab-case",
      "enforceRoles": true
    },
    "layers": {
      "allowCrossDomainImports": false,
      "allowLogicInApp": false
    },
    "validation": {
      "checkPurity": true,
      "checkCircularDeps": true
    }
  },
  "ignore": [
    "**/node_modules/**",
    "**/dist/**",
    "**/*.test.ts"
  ],
  "templates": {
    "default": "standard",
    "custom": {
      "admin": "./templates/admin-template"
    }
  }
}
```

---

## CLI Architecture

### Plugin System

```typescript
// sdd-plugin-custom.ts
import { SddPlugin } from '@sdd/cli';

export const customPlugin: SddPlugin = {
  name: 'custom-validator',
  version: '1.0.0',

  hooks: {
    beforeGenerate: async (context) => {
      // Custom logic before file generation
    },

    afterGenerate: async (context) => {
      // Custom logic after file generation
    },

    validate: async (file) => {
      // Custom validation rules
      return {
        isValid: true,
        errors: [],
      };
    },
  },
};
```

### Usage
```bash
sdd gen domains/user/profile --plugin custom-validator
```

---

## Performance

### Incremental Checking

S-SDD CLI uses incremental checking for optimal performance:

- **Staged files only**: `sdd check --staged` (< 500ms)
- **Full project**: Caches AST and dependency graph
- **Watch mode**: Incremental re-validation on file change

### Benchmarks

| Project Size | Files | Full Check | Incremental Check |
|--------------|-------|------------|-------------------|
| Small        | < 100 | 0.5s       | 0.1s              |
| Medium       | 100-500 | 2s       | 0.2s              |
| Large        | 500-2000 | 8s      | 0.5s              |
| Enterprise   | 2000+ | 30s        | 1s                |

---

## Troubleshooting

### Common Issues

#### 1. "Permission denied" on file generation

```bash
# Fix: Ensure write permissions
chmod +x node_modules/.bin/sdd
```

#### 2. "Invalid tree format" on sync

```bash
# Fix: Validate YAML/JSON format
npx yaml-validator design-tree.yaml
```

#### 3. "Circular dependency detected"

```bash
# Fix: Analyze and break the cycle
sdd analyze --graph
# Output: circular-deps.svg
```

---

## Next Steps

- 📖 [Core Protocol](./core-protocol.md) - Understand the architecture
- 📊 [Spec Viewer](./spec-viewer-guide.md) - Visualize your structure
- 🤖 [AI Integration](./ai-integration.md) - Work with AI assistants

---

**Need help?** Run `sdd --help` or visit [docs.sdd.dev](https://docs.sdd.dev)
