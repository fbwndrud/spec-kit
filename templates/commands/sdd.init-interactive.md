---
description: Initialize a Spec-Driven Development (SDD) project through interactive questions
handoffs:
  - label: Generate Additional Feature
    agent: sdd.generate
    prompt: Generate an additional feature for the project
  - label: Analyze Existing Code
    agent: sdd.analyze
    prompt: Analyze existing code structure
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command initializes a new Spec-Driven Development (SDD) project by guiding you through an interactive process. SDD enforces strict separation of concerns across 4 file types per feature:

1. `.spec.ts` - TypeScript interfaces ONLY (no implementation)
2. `.logic.ts` - Pure business logic functions (no UI imports)
3. `.ui.tsx` - React components ONLY (no business logic)
4. `.page.tsx` - Orchestration layer (connects UI + logic)

### Step 1: Gather Project Information

Ask the user the following questions **one at a time** (wait for each answer before proceeding):

**Q1: What service/application are you building?**
- Wait for user response
- Extract project name and domain

**Q2: What are the 3-5 core features of your application?**
- Wait for user response
- List each feature clearly

**Q3: For each feature, what are the main actions users will perform?**
- For each feature mentioned in Q2, ask:
  - "For [FEATURE_NAME], what can users do?"
  - Examples: create, read, update, delete, filter, search, etc.

**Q4: What technology stack are you using?**
- Wait for user response
- Confirm: React/TypeScript, or adjust templates accordingly

### Step 2: Propose Domain Structure

Based on the answers, propose a directory structure like:

```
src/
  domain/
    [feature1]/
      [feature1].spec.ts
      [feature1].logic.ts
      [feature1].ui.tsx
      [feature1].page.tsx
    [feature2]/
      [feature2].spec.ts
      [feature2].logic.ts
      [feature2].ui.tsx
      [feature2].page.tsx
```

**Ask for confirmation**: "Does this structure look good? (yes/no)"
- If "no", ask what to change and adjust accordingly
- If "yes", proceed to Step 3

### Step 3: Generate 4-File Structure for Each Feature

For **each feature**, create all 4 files using the templates below. Replace:
- `[FEATURE_NAME]` → PascalCase (e.g., `TodoCreate`)
- `[feature-name]` → kebab-case (e.g., `todo-create`)
- `[featureName]` → camelCase (e.g., `todoCreate`)

#### Template 1: `[feature-name].spec.ts`

```typescript
/**
 * [FEATURE_NAME] Specification
 *
 * This file contains ONLY TypeScript interfaces and types.
 * NO implementation, NO functions, NO business logic.
 *
 * Purpose: Define the contract between UI and business logic
 */

/**
 * Input data required for [FEATURE_NAME]
 */
export interface [FEATURE_NAME]Input {
  // TODO: Define input properties based on user actions
  // Example:
  // userId: string;
  // data: SomeDataType;
}

/**
 * Successful output from [FEATURE_NAME]
 */
export interface [FEATURE_NAME]Output {
  // TODO: Define output/result properties
  // Example:
  // success: boolean;
  // result: SomeResultType;
}

/**
 * Possible error types for [FEATURE_NAME]
 */
export type [FEATURE_NAME]Error =
  | { type: 'validation'; message: string; field?: string }
  | { type: 'runtime'; message: string }
  | { type: 'network'; message: string; statusCode?: number };

/**
 * Complete result type (success or error)
 */
export type [FEATURE_NAME]Result =
  | { success: true; data: [FEATURE_NAME]Output }
  | { success: false; error: [FEATURE_NAME]Error };
```

#### Template 2: `[feature-name].logic.ts`

```typescript
import type {
  [FEATURE_NAME]Input,
  [FEATURE_NAME]Result
} from './[feature-name].spec';

/**
 * [FEATURE_NAME] Business Logic
 *
 * RULES:
 * - Pure function - NO side effects (unless explicitly needed)
 * - NO UI imports (React, JSX, DOM, etc.)
 * - NO direct API calls (use dependency injection if needed)
 * - Testable in isolation
 *
 * Responsibilities:
 * 1. Validate input data
 * 2. Apply business rules
 * 3. Process data transformations
 * 4. Return structured result
 */
export async function [featureName]Logic(
  input: [FEATURE_NAME]Input
): Promise<[FEATURE_NAME]Result> {
  // TODO: Implement business logic

  // Step 1: Validate input
  // if (!input.someField) {
  //   return {
  //     success: false,
  //     error: { type: 'validation', message: 'Missing required field', field: 'someField' }
  //   };
  // }

  // Step 2: Apply business rules
  // const result = processData(input);

  // Step 3: Return result
  // return {
  //   success: true,
  //   data: { ... }
  // };

  throw new Error('Not Implemented: [feature-name] logic');
}
```

#### Template 3: `[feature-name].ui.tsx`

```tsx
import type { [FEATURE_NAME]Input } from './[feature-name].spec';

/**
 * Props for [FEATURE_NAME] component
 */
interface [FEATURE_NAME]Props extends Partial<[FEATURE_NAME]Input> {
  onAction?: (data: [FEATURE_NAME]Input) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

/**
 * [FEATURE_NAME] UI Component
 *
 * RULES:
 * - Presentation ONLY - NO business logic
 * - NO data processing (delegate to logic layer)
 * - NO direct API calls
 * - Controlled component (state managed by parent/page)
 *
 * Responsibilities:
 * 1. Render UI elements
 * 2. Collect user input
 * 3. Emit events to parent via callbacks
 */
export function [FEATURE_NAME]UI(props: [FEATURE_NAME]Props) {
  const { onAction, onCancel, isLoading = false } = props;

  // TODO: Implement UI
  // - Form inputs
  // - Buttons
  // - Visual feedback

  return (
    <div className="[feature-name]-container">
      <h3>[FEATURE_NAME]</h3>
      <p>TODO: Implement UI for this feature</p>
      <pre>{JSON.stringify(props, null, 2)}</pre>

      <div className="actions">
        <button
          onClick={() => onAction?.(/* gather input */)}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : 'Submit'}
        </button>
        <button onClick={() => onCancel?.()}>
          Cancel
        </button>
      </div>
    </div>
  );
}
```

#### Template 4: `[feature-name].page.tsx`

```tsx
import { useState } from 'react';
import { [featureName]Logic } from './[feature-name].logic';
import { [FEATURE_NAME]UI } from './[feature-name].ui';
import type { [FEATURE_NAME]Input } from './[feature-name].spec';

/**
 * [FEATURE_NAME] Page
 *
 * ORCHESTRATION LAYER
 *
 * Responsibilities:
 * 1. Manage component state
 * 2. Connect UI to business logic
 * 3. Handle async operations
 * 4. Coordinate side effects (API calls, navigation, etc.)
 *
 * This is the ONLY place where UI and logic interact.
 */
export function [FEATURE_NAME]Page() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handle user action from UI component
   */
  const handleAction = async (input: [FEATURE_NAME]Input) => {
    setIsLoading(true);
    setError(null);

    try {
      // Call business logic
      const result = await [featureName]Logic(input);

      if (result.success) {
        // TODO: Handle success
        // - Show success message
        // - Navigate to another page
        // - Update global state
        console.log('Success:', result.data);
      } else {
        // Handle error from business logic
        setError(result.error.message);
      }
    } catch (err) {
      // Handle unexpected errors
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle cancel action
   */
  const handleCancel = () => {
    // TODO: Navigate back or reset state
    console.log('Cancelled');
  };

  return (
    <div className="[feature-name]-page">
      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      <[FEATURE_NAME]UI
        onAction={handleAction}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </div>
  );
}
```

### Step 4: Generate `sdd-map.json`

Create a project map file at the project root:

```json
{
  "sdd": {
    "version": "1.0.0",
    "projectName": "[Project Name from Q1]",
    "description": "[Service description from Q1]",
    "techStack": {
      "framework": "React",
      "language": "TypeScript",
      "paradigm": "Spec-Driven Development (SDD)"
    },
    "structure": {
      "features": [
        {
          "name": "[feature1]",
          "path": "src/domain/[feature1]",
          "files": {
            "spec": "[feature1].spec.ts",
            "logic": "[feature1].logic.ts",
            "ui": "[feature1].ui.tsx",
            "page": "[feature1].page.tsx"
          },
          "actions": ["action1", "action2"]
        }
      ]
    },
    "rules": {
      "separation": "strict",
      "fileTypes": 4,
      "noMixing": true
    }
  }
}
```

### Step 5: Update `.cursorrules` (or create if not exists)

Append the following SDD rules to `.cursorrules`:

```markdown
## SDD (Spec-Driven Development) Rules

This project follows **Spec-Driven Development (SDD)** - a strict architectural pattern that enforces separation of concerns through a 4-file structure per feature.

### File Structure

Every feature **MUST** have exactly 4 files:

1. **`.spec.ts`** - Interfaces ONLY
   - TypeScript interfaces and types
   - NO implementation
   - NO functions (except type guards if needed)
   - Defines the contract between layers

2. **`.logic.ts`** - Pure Business Logic
   - Pure functions ONLY
   - NO UI imports (React, JSX, styled-components, etc.)
   - NO direct DOM manipulation
   - NO side effects (unless explicitly required and documented)
   - Testable in complete isolation

3. **`.ui.tsx`** - React Components ONLY
   - Presentation layer ONLY
   - NO business logic
   - NO data processing (delegate to logic)
   - NO direct API calls
   - Controlled components (state from parent)

4. **`.page.tsx`** - Orchestration Layer
   - Connects UI to logic
   - Manages state
   - Handles async operations
   - Coordinates side effects
   - The ONLY place where UI and logic interact

### Development Rules

**NEVER:**
- Mix UI code in `.logic.ts` files
- Put business logic in `.ui.tsx` files
- Import `.ui.tsx` into `.logic.ts`
- Skip any of the 4 files

**ALWAYS:**
- Separate concerns strictly
- Make logic functions pure and testable
- Keep UI components presentational
- Use the page layer for orchestration

**TESTING:**
- Logic: Unit tests (pure functions, easy to test)
- UI: Component tests (props in, events out)
- Page: Integration tests (full flow)

### Example Structure

```
src/
  domain/
    user-login/
      user-login.spec.ts   ← Interfaces only
      user-login.logic.ts  ← Pure functions
      user-login.ui.tsx    ← React components
      user-login.page.tsx  ← Orchestration
```

### Violations

If you notice a violation of these rules:
1. Stop immediately
2. Refactor to correct structure
3. Ensure all 4 files exist and follow rules
```

### Step 6: Summary and Next Steps

After creating all files, provide a summary:

```
✅ SDD Project Initialized Successfully!

📁 Generated Files:
   - src/domain/[feature1]/ (4 files)
   - src/domain/[feature2]/ (4 files)
   - sdd-map.json
   - .cursorrules (updated)

📋 Features Created:
   1. [Feature 1 Name]
   2. [Feature 2 Name]
   ...

🎯 Next Steps:
   1. Review the generated file structure
   2. Implement the TODOs in each file
   3. Run tests as you implement
   4. Use /sdd.generate to add more features
   5. Use /sdd.analyze to check for violations

💡 Remember the SDD Rules:
   - .spec.ts → Interfaces ONLY
   - .logic.ts → Pure functions (NO UI)
   - .ui.tsx → Components ONLY (NO logic)
   - .page.tsx → Orchestration (connects UI + logic)
```

## Important Notes

- **NO API calls**: This command generates file templates and structure ONLY
- **User-driven**: All decisions based on interactive Q&A
- **Strict SDD**: Enforce the 4-file pattern for every feature
- **Clear separation**: Never mix UI and logic
- **Ready to code**: All files have clear TODO markers for implementation

## Error Handling

If the user provides unclear answers:
1. Ask clarifying questions
2. Provide examples
3. Suggest reasonable defaults
4. Confirm before generating files
