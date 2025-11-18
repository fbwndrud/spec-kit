---
description: Generate a new SDD feature (4-file structure)
handoffs:
  - label: Analyze All Features
    agent: sdd.analyze
    prompt: Analyze all features for SDD compliance
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command generates a new feature following the Spec-Driven Development (SDD) 4-file pattern. Use this to add features to an existing SDD project.

### Step 1: Check for Existing SDD Project

Look for evidence of an existing SDD project:
- Check for `sdd-map.json` in the project root
- Check for `.cursorrules` with SDD rules
- Check for existing `src/domain/` structure

**If SDD project found:**
- Read `sdd-map.json` to understand existing structure
- Continue to Step 2

**If NO SDD project found:**
- Warn user: "No SDD project detected. Would you like to initialize one first with `/sdd.init-interactive` or `/sdd.init-from-doc`?"
- Wait for response:
  - If "yes", stop and suggest initialization
  - If "no" or "continue", ask: "Where should I create the feature files?"

### Step 2: Parse Feature Name from Arguments

**If user provided feature name in arguments:**
- Example: `/sdd.generate user-authentication`
- Extract feature name: `user-authentication`
- Convert to different cases:
  - kebab-case: `user-authentication`
  - PascalCase: `UserAuthentication`
  - camelCase: `userAuthentication`

**If NO feature name provided:**
- Ask user: "What feature do you want to generate?"
- Wait for response
- Convert to appropriate cases

### Step 3: Gather Feature Details

Ask the user the following questions **one at a time**:

**Q1: What does this feature do? (Brief description)**
- Wait for user response
- Use this for documentation

**Q2: What actions will users perform with this feature?**
- Examples: create, read, update, delete, search, filter, export, import
- Wait for user response
- List of actions: `[action1, action2, ...]`

**Q3: What data entities are involved?**
- Examples: User, Product, Order, Comment
- Wait for user response
- Optional: If user says "none" or unclear, skip

**Q4: What input data is required?**
- Examples: userId, email, productId, filters
- Wait for user response
- Use for pre-filling interfaces

**Q5: What should this feature return?**
- Examples: created user object, list of products, success boolean
- Wait for user response
- Use for output interface

### Step 4: Determine File Location

**If `sdd-map.json` exists:**
- Read the `structure.features` array
- Use the same pattern (e.g., `src/domain/[feature-name]/`)

**If NO `sdd-map.json`:**
- Ask user: "Where should I create the feature files?"
- Default suggestion: `src/domain/[feature-name]/`
- Wait for confirmation

### Step 5: Check for Existing Feature

Check if feature directory already exists:
- `[base-path]/[feature-name]/`

**If directory exists:**
- Warn: "Feature `[feature-name]` already exists. Overwrite? (yes/no)"
- Wait for response:
  - If "no", ask for different feature name
  - If "yes", back up existing files with `.backup` extension before overwriting

### Step 6: Generate 4 Files

Create all 4 files in `[base-path]/[feature-name]/`:

#### File 1: `[feature-name].spec.ts`

```typescript
/**
 * [FEATURE_NAME] Specification
 *
 * Description: [User's description from Q1]
 *
 * This file contains ONLY TypeScript interfaces and types.
 * NO implementation, NO functions, NO business logic.
 */

/**
 * Input data for [FEATURE_NAME]
 *
 * Actions: [action1, action2, ...]
 */
export interface [FEATURE_NAME]Input {
  // TODO: Define input properties
  // Based on your description, consider:
  // [field1 from Q4]: [inferred type];
  // [field2 from Q4]: [inferred type];
}

/**
 * Output from [FEATURE_NAME]
 */
export interface [FEATURE_NAME]Output {
  // TODO: Define output properties
  // Based on your description, consider:
  // [return data from Q5]: [inferred type];
  // metadata?: {
  //   timestamp: Date;
  //   [other metadata]?: any;
  // };
}

/**
 * Error types for [FEATURE_NAME]
 */
export type [FEATURE_NAME]Error =
  | { type: 'validation'; message: string; field?: string }
  | { type: 'runtime'; message: string }
  | { type: 'network'; message: string; statusCode?: number }
  | { type: 'not-found'; message: string; id?: string }
  | { type: 'unauthorized'; message: string }
  | { type: 'forbidden'; message: string };

/**
 * Complete result type (success or error)
 */
export type [FEATURE_NAME]Result =
  | { success: true; data: [FEATURE_NAME]Output }
  | { success: false; error: [FEATURE_NAME]Error };

// If entities mentioned in Q3, add them here:
// /**
//  * [Entity] data structure
//  */
// export interface [Entity] {
//   id: string;
//   // ... fields
// }
```

#### File 2: `[feature-name].logic.ts`

```typescript
import type {
  [FEATURE_NAME]Input,
  [FEATURE_NAME]Result
} from './[feature-name].spec';

/**
 * [FEATURE_NAME] Business Logic
 *
 * Description: [User's description from Q1]
 *
 * RULES:
 * - Pure function - NO side effects
 * - NO UI imports (React, JSX, etc.)
 * - NO direct API calls (use dependency injection)
 * - Testable in isolation
 *
 * Actions to implement:
 * [Loop through actions from Q2:]
 * - [action1]: [brief note]
 * - [action2]: [brief note]
 */
export async function [featureName]Logic(
  input: [FEATURE_NAME]Input
): Promise<[FEATURE_NAME]Result> {
  // TODO: Implement business logic

  // Step 1: Input Validation
  // Validate required fields from Q4
  // Example:
  // if (!input.someField) {
  //   return {
  //     success: false,
  //     error: { type: 'validation', message: 'Missing someField', field: 'someField' }
  //   };
  // }

  // Step 2: Business Rules
  // Implement the actions from Q2:
  // - [action1]: ...
  // - [action2]: ...

  // Step 3: Data Processing
  // Process the entities from Q3 if applicable

  // Step 4: Return Result
  // Return the output format from Q5
  // return {
  //   success: true,
  //   data: { ... }
  // };

  throw new Error('Not Implemented: [feature-name] logic');
}
```

#### File 3: `[feature-name].ui.tsx`

```tsx
import type { [FEATURE_NAME]Input } from './[feature-name].spec';

/**
 * Props for [FEATURE_NAME] UI Component
 */
interface [FEATURE_NAME]Props extends Partial<[FEATURE_NAME]Input> {
  onAction?: (data: [FEATURE_NAME]Input) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  error?: string | null;
}

/**
 * [FEATURE_NAME] UI Component
 *
 * Description: [User's description from Q1]
 *
 * RULES:
 * - Presentation ONLY - NO business logic
 * - NO data processing
 * - NO direct API calls
 * - Emit events via callbacks
 *
 * User Actions (from requirements):
 * [Loop through actions from Q2:]
 * - [action1]
 * - [action2]
 */
export function [FEATURE_NAME]UI(props: [FEATURE_NAME]Props) {
  const {
    onAction,
    onCancel,
    isLoading = false,
    error = null,
    ...inputData
  } = props;

  // TODO: Implement UI for the following:
  // 1. Input fields for: [fields from Q4]
  // 2. Actions: [actions from Q2]
  // 3. Display: [output from Q5]

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // TODO: Gather input from form fields
    const input: [FEATURE_NAME]Input = {
      // Collect form data here
      ...inputData,
    };

    onAction?.(input);
  };

  return (
    <div className="[feature-name]-container">
      <div className="[feature-name]-header">
        <h2>[FEATURE_NAME]</h2>
        <p>[User's description from Q1]</p>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="[feature-name]-form">
        {/* TODO: Add input fields for [fields from Q4] */}
        <div className="form-fields">
          <p>TODO: Add form fields here</p>
          <pre>{JSON.stringify(inputData, null, 2)}</pre>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
          >
            {isLoading ? 'Processing...' : 'Submit'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>

      {/* TODO: Display results [output from Q5] */}
    </div>
  );
}
```

#### File 4: `[feature-name].page.tsx`

```tsx
import { useState } from 'react';
import { [featureName]Logic } from './[feature-name].logic';
import { [FEATURE_NAME]UI } from './[feature-name].ui';
import type { [FEATURE_NAME]Input } from './[feature-name].spec';

/**
 * [FEATURE_NAME] Page
 *
 * Description: [User's description from Q1]
 *
 * ORCHESTRATION LAYER
 *
 * This is the ONLY place where UI and business logic interact.
 * All state management, async operations, and side effects happen here.
 */
export function [FEATURE_NAME]Page() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  /**
   * Handle user action from UI
   * Connects UI component to business logic
   */
  const handleAction = async (input: [FEATURE_NAME]Input) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // Call business logic
      const result = await [featureName]Logic(input);

      if (result.success) {
        // TODO: Handle success
        setResult(result.data);

        // Optional: Side effects
        // - Show success notification
        // - Navigate to another page
        // - Update global state
        // - Trigger analytics event

        console.log('[FEATURE_NAME] Success:', result.data);
      } else {
        // Handle business logic errors
        setError(result.error.message);
        console.error('[FEATURE_NAME] Error:', result.error);
      }
    } catch (err) {
      // Handle unexpected errors
      const message = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(message);
      console.error('[FEATURE_NAME] Unexpected Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handle cancel action
   */
  const handleCancel = () => {
    // TODO: Handle cancel
    // - Reset state
    // - Navigate back
    // - Clear form

    setError(null);
    setResult(null);
    console.log('[FEATURE_NAME] Cancelled');
  };

  return (
    <div className="[feature-name]-page">
      {/* Page Header */}
      <header className="page-header">
        <h1>[FEATURE_NAME]</h1>
      </header>

      {/* Main Content */}
      <main className="page-content">
        <[FEATURE_NAME]UI
          onAction={handleAction}
          onCancel={handleCancel}
          isLoading={isLoading}
          error={error}
        />

        {/* TODO: Display results if needed */}
        {result && (
          <div className="result-display">
            <h3>Result:</h3>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </main>
    </div>
  );
}
```

### Step 7: Update `sdd-map.json`

If `sdd-map.json` exists, update it:

```json
{
  "sdd": {
    ...existing fields...,
    "structure": {
      "features": [
        ...existing features...,
        {
          "name": "[feature-name]",
          "path": "[base-path]/[feature-name]",
          "description": "[User's description from Q1]",
          "files": {
            "spec": "[feature-name].spec.ts",
            "logic": "[feature-name].logic.ts",
            "ui": "[feature-name].ui.tsx",
            "page": "[feature-name].page.tsx"
          },
          "actions": ["action1", "action2", ...],
          "entities": ["Entity1", "Entity2", ...],
          "generatedAt": "[ISO timestamp]"
        }
      ]
    }
  }
}
```

If `sdd-map.json` does NOT exist, create it:

```json
{
  "sdd": {
    "version": "1.0.0",
    "projectName": "SDD Project",
    "description": "Spec-Driven Development Project",
    "techStack": {
      "framework": "React",
      "language": "TypeScript",
      "paradigm": "Spec-Driven Development (SDD)"
    },
    "structure": {
      "features": [
        {
          "name": "[feature-name]",
          "path": "[base-path]/[feature-name]",
          "description": "[User's description]",
          "files": {
            "spec": "[feature-name].spec.ts",
            "logic": "[feature-name].logic.ts",
            "ui": "[feature-name].ui.tsx",
            "page": "[feature-name].page.tsx"
          },
          "actions": [...],
          "entities": [...],
          "generatedAt": "[ISO timestamp]"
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

### Step 8: Update `.cursorrules` (if not already present)

If `.cursorrules` doesn't have SDD rules, append them (same as in `/sdd.init-interactive`).

### Step 9: Summary

```
✅ Feature Generated Successfully!

📁 Created Files:
   ✅ [base-path]/[feature-name]/[feature-name].spec.ts
   ✅ [base-path]/[feature-name]/[feature-name].logic.ts
   ✅ [base-path]/[feature-name]/[feature-name].ui.tsx
   ✅ [base-path]/[feature-name]/[feature-name].page.tsx

📋 Feature Details:
   Name: [FEATURE_NAME]
   Description: [User's description]
   Actions: [action1, action2, ...]
   Entities: [Entity1, Entity2, ...]

📝 Updated:
   ✅ sdd-map.json (feature added)
   ✅ .cursorrules (SDD rules)

🎯 Next Steps:
   1. Review the generated files
   2. Implement TODOs in [feature-name].logic.ts
   3. Build UI in [feature-name].ui.tsx
   4. Test the feature in [feature-name].page.tsx
   5. Use /sdd.analyze to verify SDD compliance

💡 Remember:
   - .spec.ts → Interfaces ONLY
   - .logic.ts → Pure functions (NO UI)
   - .ui.tsx → Components ONLY (NO logic)
   - .page.tsx → Orchestration (connects UI + logic)
```

## Advanced Options

### Generate Multiple Related Features

If user says something like "generate CRUD for User":
1. Ask: "Should I generate 4 separate features (Create, Read, Update, Delete)? (yes/no)"
2. If yes, generate:
   - `user-create/` (4 files)
   - `user-read/` (4 files)
   - `user-update/` (4 files)
   - `user-delete/` (4 files)

### Pre-fill from Similar Features

If similar features exist:
1. Detect patterns (e.g., existing `product-create/`)
2. Ask: "I found a similar feature `product-create`. Should I use it as a template? (yes/no)"
3. If yes, copy structure and naming patterns

## Error Handling

**If feature name is invalid:**
- Must be kebab-case or convertible to it
- No special characters except hyphens
- Example fixes: "User Login" → "user-login"

**If insufficient information:**
- Ask clarifying questions
- Provide examples
- Use reasonable defaults

**If directory creation fails:**
- Check permissions
- Suggest alternative paths
- Report error clearly

## Important Notes

- **NO API calls**: Generate local files only
- **4 files always**: Never skip any of the 4 files
- **Smart defaults**: Use user's answers to pre-fill as much as possible
- **Traceability**: Update `sdd-map.json` for tracking
- **SDD compliance**: Always follow the strict separation rules
