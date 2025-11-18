---
description: Analyze codebase for SDD (Spec-Driven Development) compliance and patterns
handoffs:
  - label: Fix SDD Violations
    agent: sdd.generate
    prompt: Generate corrected SDD structure for violating features
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command analyzes existing code to identify SDD patterns, violations, and improvement opportunities.

### Execution Flow

1. **Project Detection**:

   a. Check for `sdd-map.json`:
      - **If exists**: Load known SDD structure
      - **If not**: Scan for potential SDD patterns in codebase

   b. Determine analysis scope:
      - If `{ARGS}` contains path: Analyze specific directory/file
      - If empty: Analyze entire `src/` directory (or current directory)

2. **File Discovery**:

   Scan for SDD-related files:

   a. **Pattern Matching**:
      - Find `.spec.ts` files (type definitions)
      - Find `.logic.ts` files (business logic)
      - Find `.ui.tsx` or `.ui.jsx` files (UI components)
      - Find `.page.tsx` or `.page.jsx` files (orchestration)

   b. **Grouping by Feature**:
      - Group files by directory/feature name
      - Identify complete feature sets (all 4 files)
      - Identify partial implementations (missing files)

   c. **Report Discovery**:
      ```
      📊 SDD File Discovery:

      Complete Features (all 4 files):
      ✓ src/todo/create/ (create.spec.ts, create.logic.ts, create.ui.tsx, create.page.tsx)
      ✓ src/todo/update/ (update.spec.ts, update.logic.ts, update.ui.tsx, update.page.tsx)

      Partial Features (missing files):
      ⚠ src/todo/delete/ (has: spec.ts, logic.ts | missing: ui.tsx, page.tsx)

      Non-SDD Files:
      - src/utils/helpers.ts
      - src/components/Button.tsx
      ```

3. **Compliance Analysis**:

   For each discovered feature, check SDD rules:

   **Rule 1: .spec.ts must contain ONLY types/interfaces**

   Violations to detect:
   - Function implementations
   - Class definitions with methods
   - Export of non-type values (constants, functions)
   - Import of non-type dependencies

   ```typescript
   // ✅ GOOD - Types only
   export interface UserInput { name: string; }
   export type UserError = { type: 'validation'; message: string };

   // ❌ BAD - Implementation in spec
   export function validateUser() { ... }
   export const DEFAULT_USER = { ... };
   ```

   **Rule 2: .logic.ts must NOT import UI libraries**

   Violations to detect:
   - Imports from 'react', 'vue', 'angular', etc.
   - Imports from UI component files (.ui.tsx, .ui.jsx)
   - Use of JSX/TSX syntax
   - DOM manipulation code

   ```typescript
   // ✅ GOOD - Pure logic
   import type { UserInput } from './user.spec';
   export async function createUserLogic(input: UserInput) { ... }

   // ❌ BAD - UI dependencies
   import React from 'react';
   import { Button } from './components';
   ```

   **Rule 3: .ui.tsx must NOT contain business logic**

   Violations to detect:
   - Complex calculations/algorithms
   - Direct API calls (fetch, axios, etc.)
   - Data validation logic
   - Database/storage operations
   - Business rule implementations

   ```typescript
   // ✅ GOOD - Presentation only
   export function UserUI({ name, onSubmit }) {
     return <button onClick={() => onSubmit(name)}>Submit</button>;
   }

   // ❌ BAD - Business logic in UI
   export function UserUI({ name }) {
     const valid = name.length > 3 && /^[a-z]+$/.test(name); // Validation
     fetch('/api/user', { method: 'POST', ... }); // API call
   }
   ```

   **Rule 4: .page.tsx must orchestrate, not implement**

   Violations to detect:
   - Business logic implementation (should call .logic.ts)
   - Complex UI rendering (should use .ui.tsx)
   - Direct type definitions (should import from .spec.ts)

   ```typescript
   // ✅ GOOD - Orchestration
   export function UserPage() {
     const handleSubmit = async (input) => {
       const result = await userLogic(input);
       if (result.success) { ... }
     };
     return <UserUI onSubmit={handleSubmit} />;
   }

   // ❌ BAD - Implementing business logic
   export function UserPage() {
     const handleSubmit = async (input) => {
       if (input.name.length < 3) return; // Should be in .logic.ts
       const response = await fetch('/api/user', ...); // Should be in .logic.ts
     };
     return <form>...</form>; // Should use .ui.tsx component
   }
   ```

4. **Analysis Report Generation**:

   Create a comprehensive report:

   ```markdown
   # SDD Compliance Report

   Generated: {TIMESTAMP}
   Scope: {ANALYSIS_SCOPE}

   ## Summary

   | Metric | Count |
   |--------|-------|
   | Total Features Analyzed | {COUNT} |
   | Compliant Features | {COUNT} ✓ |
   | Features with Violations | {COUNT} ⚠ |
   | Partial Features (missing files) | {COUNT} ⚠ |
   | Total Violations | {COUNT} |

   ## Compliance Score: {PERCENTAGE}%

   ---

   ## Detailed Analysis

   ### ✓ Compliant Features

   #### Feature: CreateUser
   - Location: `src/auth/create-user/`
   - Files: All 4 files present
   - Status: ✅ PASS
   - Notes: Follows all SDD rules correctly

   ---

   ### ⚠ Features with Violations

   #### Feature: UpdateUser
   - Location: `src/auth/update-user/`
   - Files: All 4 files present
   - Status: ❌ FAIL
   - Violations: 2

   **Violation 1: Business Logic in UI**
   - File: `src/auth/update-user/update-user.ui.tsx:42`
   - Rule: .ui.tsx must NOT contain business logic
   - Code:
     ```typescript
     const isValid = email.includes('@') && password.length >= 8;
     ```
   - Fix: Move validation to `update-user.logic.ts`

   **Violation 2: UI Import in Logic**
   - File: `src/auth/update-user/update-user.logic.ts:3`
   - Rule: .logic.ts must NOT import UI libraries
   - Code:
     ```typescript
     import React from 'react';
     ```
   - Fix: Remove React import, keep logic pure

   ---

   ### ⚠ Partial Features (Missing Files)

   #### Feature: DeleteUser
   - Location: `src/auth/delete-user/`
   - Present: `delete-user.spec.ts`, `delete-user.logic.ts`
   - Missing: `delete-user.ui.tsx`, `delete-user.page.tsx`
   - Recommendation: Run `/sdd.generate DeleteUser` to create missing files

   ---

   ## Violation Summary by Type

   | Violation Type | Count | Severity |
   |---------------|-------|----------|
   | Business logic in UI | 5 | HIGH |
   | UI imports in logic | 3 | HIGH |
   | Implementation in spec | 2 | HIGH |
   | Missing orchestration | 4 | MEDIUM |
   | Missing files | 3 | MEDIUM |
   | Naming inconsistencies | 2 | LOW |

   ---

   ## Non-SDD Code Detected

   Files that don't follow SDD pattern:

   - `src/utils/helpers.ts` - Utility functions (OK)
   - `src/components/Button.tsx` - Shared component (OK)
   - `src/api/client.ts` - API client (OK)
   - `src/legacy/UserManager.ts` - ⚠ Consider refactoring to SDD

   ---

   ## Recommendations

   ### High Priority

   1. **Fix Business Logic in UI** (5 violations)
      - Move validation logic to `.logic.ts` files
      - Move API calls to `.logic.ts` files
      - Keep components pure and presentational

   2. **Remove UI Dependencies from Logic** (3 violations)
      - Remove React/UI library imports from `.logic.ts`
      - Ensure logic functions are pure and testable

   3. **Clean Up Spec Files** (2 violations)
      - Remove function implementations from `.spec.ts`
      - Keep only type/interface definitions

   ### Medium Priority

   4. **Complete Partial Features** (3 features)
      - Run `/sdd.generate` for missing feature files
      - Ensure all features have 4 files

   5. **Add Missing Orchestration** (4 violations)
      - Create `.page.tsx` files for features lacking orchestration
      - Connect UI and logic properly

   ### Low Priority

   6. **Fix Naming Inconsistencies** (2 violations)
      - Ensure consistent naming across related files
      - Follow PascalCase for types, camelCase for functions

   ---

   ## Next Steps

   1. Review violations above
   2. Fix HIGH severity issues first
   3. Run `/sdd.analyze` again to verify fixes
   4. Use `/sdd.generate` to complete partial features
   5. Update `sdd-map.json` with current structure

   ---

   ## Legend

   - ✅ PASS - Fully compliant with SDD rules
   - ❌ FAIL - Has violations that need fixing
   - ⚠ WARNING - Missing files or minor issues
   - 📊 INFO - Additional information
   ```

5. **Interactive Fixing** (Optional):

   After showing the report, offer to fix violations:

   ```
   Found {COUNT} violations. Would you like me to:

   1. Fix all violations automatically
   2. Fix HIGH severity violations only
   3. Show me how to fix each violation manually
   4. Generate report file only (no fixes)

   Your choice (1-4):
   ```

   If user chooses auto-fix:
   - Create backup of files before modification
   - Apply fixes systematically
   - Report success/failure for each fix
   - Generate updated analysis report

6. **Update sdd-map.json**:

   If `sdd-map.json` exists but is outdated:

   ```
   ⚠ sdd-map.json is out of sync with actual files.

   Update map file? (yes/no)
   ```

   If yes:
   - Regenerate map based on discovered files
   - Preserve user-added metadata
   - Update feature statuses

7. **Export Options**:

   Ask if user wants to export the report:

   ```
   Export report as:
   1. Markdown file (sdd-analysis.md)
   2. JSON file (sdd-analysis.json)
   3. Console only (no export)

   Your choice (1-3):
   ```

## Detection Strategies

### Finding Business Logic in UI

Look for:
- `if` statements with complex conditions
- Mathematical calculations beyond simple display formatting
- Regular expressions for validation
- `fetch()`, `axios()`, or other API calls
- Direct database/storage operations
- `try/catch` blocks around business operations (not just UI error boundaries)

### Finding UI Dependencies in Logic

Look for imports from:
- `'react'`, `'vue'`, `'angular'`, `'svelte'`
- `'react-dom'`, `'@angular/core'`, `'vue/dist'`
- Local component files (`*.ui.tsx`, `*.ui.jsx`, `*.component.tsx`)
- UI libraries (`'@mui/material'`, `'antd'`, `'bootstrap'`, etc.)

Look for syntax:
- JSX elements (`<Component />`, `<div>`, etc.)
- `useState`, `useEffect`, `useContext`, etc.
- `this.setState`, component lifecycle methods

### Finding Implementations in Spec

Look for:
- Function/method bodies (not just signatures)
- `export const`, `export let` (values, not types)
- Class definitions with method implementations
- Default values beyond type definitions
- `as const` assertions with complex objects

## Edge Cases

### Shared Types

Shared type files (e.g., `common.types.ts`) are OK if they:
- Contain only types/interfaces
- Are imported by multiple features
- Don't have feature-specific logic

### Utility Functions

Pure utility functions (e.g., `formatDate()`, `debounce()`) are OK if they:
- Live in separate `utils/` directory
- Are pure functions (no side effects)
- Are not feature-specific business logic

### Shared Components

Shared UI components (e.g., `Button`, `Input`) are OK if they:
- Live in `components/` directory
- Are reusable across features
- Don't contain feature-specific logic

## Error Handling

If analysis fails:
1. Report which directories were scanned
2. List any files that couldn't be parsed
3. Show partial results if available
4. Suggest manual review for unparseable files

## Output Format

The report should be:
- **Clear**: Easy to understand violations
- **Actionable**: Specific fixes with line numbers
- **Prioritized**: HIGH/MEDIUM/LOW severity
- **Complete**: Cover all analyzed features
- **Visual**: Use emojis/symbols for quick scanning

## Validation

After analysis:
1. Verify report includes all discovered files
2. Check that violation line numbers are accurate
3. Ensure recommendations are specific and actionable
4. Validate any auto-fixes didn't break code
5. Confirm sdd-map.json is valid JSON if updated

## Notes

- This command is read-only by default (unless user opts for auto-fix)
- Analysis is fast for most codebases (<1000 files)
- Report can be exported for CI/CD integration
- Works on both SDD and non-SDD projects (will identify SDD patterns)
- Can be run as a pre-commit hook to enforce SDD compliance
