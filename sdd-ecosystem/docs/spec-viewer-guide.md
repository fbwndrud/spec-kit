# Pillar C: Spec-Viewer Guide

**"Live-Doc" - 시각화 대시보드**

> 코드를 읽지 못하는 이해관계자를 위한 실시간 문서.

## Overview

Spec-Viewer는 S-SDD 프로젝트의 구조와 명세를 시각화하는 웹 기반 대시보드입니다.

**핵심 기능**:
- 📝 자동 API 명세서 생성 (`*.spec.ts` 파싱)
- 🕸️ 의존성 그래프 시각화
- 🔍 실시간 코드 탐색
- 📊 아키텍처 메트릭스
- 🎯 Zero-Config (별도 주석 불필요)

## Quick Start

### Installation

```bash
# Global installation
npm install -g @sdd/viewer

# Or local to project
npm install --save-dev @sdd/viewer
```

### Start Viewer

```bash
# Start in current directory
sdd-viewer

# Or specify project path
sdd-viewer ./my-project

# Custom port
sdd-viewer --port 3001

# Watch mode (auto-refresh on file changes)
sdd-viewer --watch
```

Access at: `http://localhost:3000`

---

## Features

### 1. Spec Documentation

Automatically generate API documentation from `.spec.ts` files.

#### Input: `domains/user/profile.spec.ts`

```typescript
/**
 * User Profile Domain
 *
 * @description Handles user profile data and transformations
 */

/**
 * User entity from database
 */
export interface User {
  /** Unique user identifier */
  id: string;

  /** User's first name */
  firstName: string;

  /** User's last name */
  lastName: string;

  /** User's email address */
  email: string;

  /** User's birth date */
  birthDate: Date;

  /** Account creation timestamp */
  createdAt: Date;
}

/**
 * User profile view model for presentation layer
 */
export interface UserProfileViewModel {
  /** Full name (formatted) */
  fullName: string;

  /** Calculated age */
  age: number;

  /** Email address */
  email: string;

  /** Avatar URL (if available) */
  avatarUrl?: string;
}

/**
 * Input for updating user profile
 */
export interface UpdateProfileInput {
  /** Updated first name */
  firstName?: string;

  /** Updated last name */
  lastName?: string;

  /** Updated email address */
  email?: string;
}
```

#### Output: Auto-Generated Documentation

![Spec Viewer Documentation](../assets/spec-viewer-docs.png)

**Features**:
- Type definitions with descriptions
- Field documentation from JSDoc comments
- Required vs optional field indicators
- Type relationships visualization

---

### 2. Dependency Graph

Visualize module dependencies using Mermaid.js.

#### Graph Types

##### Domain-Level Graph
```mermaid
graph TD
    App[app/] --> User[domains/user]
    App --> Order[domains/order]
    App --> Shared[shared/]

    User --> Shared
    Order --> Shared

    style App fill:#e1f5ff
    style User fill:#fff4e1
    style Order fill:#fff4e1
    style Shared fill:#e1ffe1
```

##### Feature-Level Graph
```mermaid
graph LR
    Profile[profile.spec.ts] --> ProfileLogic[profile.logic.ts]
    ProfileLogic --> ProfileUI[profile.ui.tsx]
    ProfileLogic --> FormatDate[shared/lib/date]
    ProfileUI --> Button[shared/ui/button]

    style Profile fill:#e1f5ff
    style ProfileLogic fill:#fff4e1
    style ProfileUI fill:#ffe1e1
```

##### File-Level Graph
```mermaid
graph TD
    A[order-creation.logic.ts] --> B[order-validation.logic.ts]
    A --> C[shared/api/order-api.ts]
    B --> D[shared/lib/validation.ts]
    C --> E[shared/api/client.ts]

    style A fill:#fff4e1
    style B fill:#fff4e1
    style C fill:#e1ffe1
    style D fill:#e1ffe1
    style E fill:#e1ffe1
```

---

### 3. Architecture Explorer

Interactive tree view of your project structure.

```
📦 my-project
┣ 📂 app
┃ ┣ 📂 pages
┃ ┃ ┣ 📄 dashboard.page.tsx
┃ ┃ ┗ 📄 user-profile.page.tsx
┃ ┗ 📂 routes
┃   ┗ 📄 routes.ts
┣ 📂 domains
┃ ┣ 📂 user
┃ ┃ ┣ 📂 profile
┃ ┃ ┃ ┣ 📘 profile.spec.ts
┃ ┃ ┃ ┣ 🔧 profile.logic.ts
┃ ┃ ┃ ┣ 🎨 profile.ui.tsx
┃ ┃ ┃ ┗ ✅ profile.test.ts
┃ ┃ ┗ 📂 authentication
┃ ┃   ┣ 📘 authentication.spec.ts
┃ ┃   ┣ 🔧 authentication.logic.ts
┃ ┃   ┗ 🎨 authentication.ui.tsx
┃ ┗ 📂 order
┃   ┣ 📂 creation
┃   ┣ 📂 payment
┃   ┗ 📂 history
┗ 📂 shared
  ┣ 📂 ui
  ┃ ┣ 📂 button
  ┃ ┣ 📂 input
  ┃ ┗ 📂 modal
  ┣ 📂 lib
  ┃ ┣ 📂 date
  ┃ ┣ 📂 string
  ┃ ┗ 📂 number
  ┗ 📂 api
    ┣ 📄 client.ts
    ┗ 📄 types.ts
```

**Features**:
- Click to navigate
- File type icons
- Layer color coding
- Search and filter

---

### 4. Architecture Metrics

Real-time health metrics for your codebase.

#### Dashboard View

```
┌─────────────────────────────────────────┐
│  📊 Architecture Health                 │
├─────────────────────────────────────────┤
│  Overall Score: 92/100 🟢               │
│                                         │
│  Layer Compliance:     95% ✅           │
│  Naming Convention:    98% ✅           │
│  Purity Score:         88% 🟡           │
│  Test Coverage:        76% 🟡           │
│  Documentation:        91% ✅           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  🎯 Domain Distribution                 │
├─────────────────────────────────────────┤
│  user:         42 files (35%)           │
│  order:        28 files (23%)           │
│  payment:      18 files (15%)           │
│  product:      15 files (12%)           │
│  other:        18 files (15%)           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  ⚠️  Architecture Violations (3)        │
├─────────────────────────────────────────┤
│  ❌ Cross-domain import detected        │
│     domains/order/checkout.logic.ts:23  │
│     → domains/user/user.logic.ts        │
│                                         │
│  ⚠️  Logic in app layer                 │
│     app/pages/dashboard.page.tsx:45     │
│     → Contains business logic           │
│                                         │
│  ⚠️  Missing test file                  │
│     domains/payment/stripe.logic.ts     │
│     → No corresponding test file        │
└─────────────────────────────────────────┘
```

#### Metrics Breakdown

| Metric | Description | Ideal Range |
|--------|-------------|-------------|
| **Layer Compliance** | % of files in correct layers | > 95% |
| **Naming Convention** | % following naming rules | > 95% |
| **Purity Score** | % of pure functions in `.logic.ts` | > 90% |
| **Test Coverage** | % of logic files with tests | > 80% |
| **Documentation** | % of types with JSDoc | > 85% |
| **Dependency Health** | No circular dependencies | 100% |

---

### 5. Real-Time Code Explorer

Search and navigate your codebase with intelligent filters.

#### Search Features

```
🔍 Search: "user profile"

Results (8):
  📘 domains/user/profile/profile.spec.ts
     Types: User, UserProfileViewModel, UpdateProfileInput

  🔧 domains/user/profile/profile.logic.ts
     Functions: transformToViewModel, formatFullName, calculateAge

  🎨 domains/user/profile/profile.ui.tsx
     Components: UserProfileCard, UserProfileForm

  📄 app/pages/user-profile.page.tsx
     Pages: UserProfilePage

  ✅ domains/user/profile/profile.test.ts
     Tests: 12 test cases
```

#### Filters

- **By Layer**: `app`, `domains`, `shared`
- **By Domain**: `user`, `order`, `payment`
- **By Role**: `.spec`, `.logic`, `.ui`, `.page`, `.flow`
- **By Type**: Functions, Interfaces, Components, Pages

---

## Configuration

### `spec-viewer.config.js`

```javascript
module.exports = {
  // Server settings
  server: {
    port: 3000,
    host: 'localhost',
  },

  // Parser settings
  parser: {
    // Include/exclude patterns
    include: ['**/*.spec.ts', '**/*.logic.ts', '**/*.ui.tsx'],
    exclude: ['**/node_modules/**', '**/dist/**'],

    // TypeScript config
    tsconfig: './tsconfig.json',
  },

  // Visualization settings
  visualization: {
    // Graph engine
    graphEngine: 'mermaid', // or 'cytoscape', 'd3'

    // Theme
    theme: 'light', // or 'dark', 'auto'

    // Layout algorithm for dependency graphs
    graphLayout: 'dagre', // or 'force', 'hierarchy'
  },

  // Documentation settings
  documentation: {
    // Show private members
    includePrivate: false,

    // Generate examples from tests
    includeExamples: true,

    // Markdown rendering
    markdown: {
      syntaxHighlight: true,
      theme: 'github',
    },
  },

  // Metrics settings
  metrics: {
    // Enable/disable specific metrics
    enabled: {
      layerCompliance: true,
      namingConvention: true,
      purityScore: true,
      testCoverage: true,
      documentation: true,
    },

    // Thresholds for warnings
    thresholds: {
      layerCompliance: 95,
      namingConvention: 95,
      purityScore: 90,
      testCoverage: 80,
      documentation: 85,
    },
  },

  // Export settings
  export: {
    // Enable static site generation
    static: true,

    // Output directory for static export
    outDir: './docs/spec-viewer',

    // Formats
    formats: ['html', 'json', 'markdown'],
  },
};
```

---

## Integration

### CI/CD Integration

#### Generate Static Documentation

```bash
# Generate static docs
sdd-viewer --static --out ./docs

# Upload to GitHub Pages
gh-pages -d docs
```

#### GitHub Actions

```yaml
# .github/workflows/docs.yml
name: Generate Documentation

on:
  push:
    branches: [main]

jobs:
  docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3

      - name: Install dependencies
        run: npm ci

      - name: Generate Spec Viewer docs
        run: npx sdd-viewer --static --out ./docs

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./docs
```

### VS Code Extension

```bash
# Install VS Code extension
code --install-extension sdd.spec-viewer
```

**Features**:
- Inline spec preview
- Hover documentation
- Jump to definition
- Dependency graph in sidebar

---

## API

### Programmatic Usage

```typescript
import { SpecViewer } from '@sdd/viewer';

const viewer = new SpecViewer({
  projectPath: './my-project',
  config: {
    parser: {
      include: ['**/*.spec.ts'],
    },
  },
});

// Parse project
await viewer.parse();

// Get project structure
const structure = viewer.getStructure();

// Get domain dependencies
const deps = viewer.getDependencies('domains/user');

// Generate static docs
await viewer.export({
  format: 'html',
  outDir: './docs',
});

// Start dev server
await viewer.serve({
  port: 3000,
  watch: true,
});
```

### Custom Plugins

```typescript
import { SpecViewerPlugin } from '@sdd/viewer';

const customPlugin: SpecViewerPlugin = {
  name: 'custom-metric',
  version: '1.0.0',

  hooks: {
    // Calculate custom metric
    onCalculateMetrics: async (project) => {
      return {
        customScore: calculateCustomScore(project),
      };
    },

    // Add custom visualization
    onRenderGraph: async (graph) => {
      // Add custom nodes/edges
      graph.addNode({
        id: 'custom',
        label: 'Custom Node',
      });
    },
  },
};

viewer.use(customPlugin);
```

---

## Examples

### Example 1: Basic Project Documentation

```bash
# Start viewer for current project
cd my-project
sdd-viewer

# View at http://localhost:3000
```

### Example 2: Export to Static Site

```bash
# Generate static documentation
sdd-viewer --static --out ./public/docs

# Serve static files
npx serve ./public/docs
```

### Example 3: Custom Theme

```javascript
// spec-viewer.config.js
module.exports = {
  visualization: {
    theme: 'dark',
    colors: {
      app: '#e1f5ff',
      domains: '#fff4e1',
      shared: '#e1ffe1',
    },
  },
};
```

---

## Troubleshooting

### Common Issues

#### 1. "Failed to parse TypeScript files"

```bash
# Ensure tsconfig.json is valid
npx tsc --noEmit

# Specify custom tsconfig
sdd-viewer --tsconfig ./tsconfig.build.json
```

#### 2. "Port 3000 already in use"

```bash
# Use different port
sdd-viewer --port 3001
```

#### 3. "Graph too complex to render"

```bash
# Use hierarchical layout
# spec-viewer.config.js
module.exports = {
  visualization: {
    graphLayout: 'hierarchy',
    maxNodes: 50, // Limit nodes
  },
};
```

---

## Performance

### Optimization Tips

1. **Incremental Parsing**: Only re-parse changed files
2. **Lazy Loading**: Load graphs on demand
3. **Caching**: Cache AST and dependency analysis
4. **Filtering**: Exclude unnecessary files

### Benchmarks

| Project Size | Files | Parse Time | Graph Generation |
|--------------|-------|------------|------------------|
| Small        | < 100 | 1s         | 0.5s             |
| Medium       | 500   | 5s         | 2s               |
| Large        | 2000  | 20s        | 8s               |

---

## Next Steps

- 📖 [Core Protocol](./core-protocol.md) - Architecture guidelines
- 🛠️ [CLI Reference](./cli-reference.md) - Command-line tools
- 🤖 [AI Integration](./ai-integration.md) - Work with AI

---

**Questions?** Check the [FAQ](./faq.md) or open an [issue](https://github.com/sdd-ecosystem/spec-viewer/issues)
