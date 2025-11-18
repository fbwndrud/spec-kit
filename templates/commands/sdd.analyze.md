---
description: Analyze existing code for SDD compliance and violations
handoffs:
  - label: Generate Missing Feature
    agent: sdd.generate
    prompt: Generate a missing feature that was detected
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command analyzes your codebase to detect SDD violations and provide actionable recommendations. It checks:

1. **File Structure Compliance** - Are all 4 files present per feature?
2. **Separation of Concerns** - Are rules violated (UI in logic, logic in UI)?
3. **Missing Features** - Features in `sdd-map.json` but files missing?
4. **Orphaned Files** - Files exist but not registered in `sdd-map.json`?
5. **Import Violations** - `.logic.ts` importing React/UI? `.ui.tsx` doing business logic?
6. **Naming Consistency** - Do file names match conventions?

### Step 1: Determine Scope

**If user provided a feature name in arguments:**
- Example: `/sdd.analyze user-login`
- Analyze only that feature
- Skip Step 2, go directly to Step 3 with that feature

**If NO feature name provided:**
- Analyze entire project
- Continue to Step 2

### Step 2: Discover SDD Project Structure

**Method A: Read `sdd-map.json`**
- If exists, extract all features from `structure.features[]`
- Use the paths defined there

**Method B: Scan filesystem**
- If `sdd-map.json` missing, scan for SDD patterns:
  - Look for directories with 4 files: `*.spec.ts`, `*.logic.ts`, `*.ui.tsx`, `*.page.tsx`
  - Common locations: `src/domain/`, `src/features/`, `src/modules/`

**If NO SDD structure found:**
- Ask user: "No SDD project detected. Would you like to analyze a specific directory for SDD compliance?"
- Wait for response
- If path provided, scan that path

### Step 3: Analyze Each Feature

For each feature, run these checks:

#### Check 1: File Existence

Verify all 4 required files exist:
- ✅ `[feature-name].spec.ts`
- ✅ `[feature-name].logic.ts`
- ✅ `[feature-name].ui.tsx`
- ✅ `[feature-name].page.tsx`

**Violations:**
- ❌ Missing any of the 4 files
- ❌ Extra files in feature directory (allowed but warn)

#### Check 2: Spec File (`.spec.ts`)

Read the `.spec.ts` file and check:

**MUST have:**
- ✅ Interface for `Input` type
- ✅ Interface for `Output` type
- ✅ Type for `Error` (or `Result`)

**MUST NOT have:**
- ❌ Function implementations
- ❌ Business logic
- ❌ Default export (should use named exports)
- ❌ Imports from `.logic.ts` or `.ui.tsx`

**Violations to detect:**
```typescript
// ❌ VIOLATION: Implementation in spec file
export const processData = (input) => { ... }

// ❌ VIOLATION: Default export
export default interface UserInput { ... }

// ✅ CORRECT: Interfaces only
export interface UserInput { ... }
export interface UserOutput { ... }
```

#### Check 3: Logic File (`.logic.ts`)

Read the `.logic.ts` file and check:

**MUST have:**
- ✅ Import types from `.spec.ts`
- ✅ Export function(s) for business logic
- ✅ Return type matches spec (`Result` or `Promise<Result>`)

**MUST NOT have:**
- ❌ React imports (`import React`, `import { useState }`, etc.)
- ❌ JSX syntax (`<Component />`, `<div>`, etc.)
- ❌ UI library imports (`styled-components`, `@mui`, etc.)
- ❌ DOM manipulation (`document.`, `window.`)
- ❌ Component definitions

**Violations to detect:**
```typescript
// ❌ VIOLATION: React import in logic
import React from 'react';
import { useState } from 'react';

// ❌ VIOLATION: JSX in logic
return <div>Hello</div>;

// ❌ VIOLATION: UI library
import styled from 'styled-components';

// ✅ CORRECT: Pure logic
import type { UserInput, UserResult } from './user.spec';
export async function userLogic(input: UserInput): Promise<UserResult> {
  // Pure business logic
}
```

#### Check 4: UI File (`.ui.tsx`)

Read the `.ui.tsx` file and check:

**MUST have:**
- ✅ Import types from `.spec.ts`
- ✅ Export React component (named export)
- ✅ Props interface
- ✅ Callbacks for user actions (`onAction`, `onSubmit`, etc.)

**MUST NOT have:**
- ❌ Business logic implementations
- ❌ Direct API calls (fetch, axios)
- ❌ Data transformations (use props or callbacks)
- ❌ Import from `.logic.ts`
- ❌ Complex state logic (should be in page)

**Violations to detect:**
```typescript
// ❌ VIOLATION: Business logic in UI
export function UserUI(props) {
  const validateEmail = (email) => {
    // Complex validation logic
    return /regex/.test(email);
  };
  // Should delegate to logic layer
}

// ❌ VIOLATION: API call in UI
const handleSubmit = async () => {
  const response = await fetch('/api/users');
  // Should be in page layer
};

// ❌ VIOLATION: Importing logic
import { userLogic } from './user.logic';

// ✅ CORRECT: Presentational component
export function UserUI(props: UserUIProps) {
  return <form onSubmit={props.onSubmit}>...</form>;
}
```

#### Check 5: Page File (`.page.tsx`)

Read the `.page.tsx` file and check:

**MUST have:**
- ✅ Import logic function from `.logic.ts`
- ✅ Import UI component from `.ui.tsx`
- ✅ Export page component
- ✅ State management (if needed)
- ✅ Event handlers connecting UI to logic

**MUST NOT have:**
- ❌ Inline business logic (delegate to `.logic.ts`)
- ❌ Inline JSX beyond basic layout (use `.ui.tsx`)
- ❌ Direct type definitions (use `.spec.ts`)

**Expected pattern:**
```typescript
// ✅ CORRECT: Orchestration
import { userLogic } from './user.logic';
import { UserUI } from './user.ui';

export function UserPage() {
  const [state, setState] = useState(...);

  const handleAction = async (input) => {
    const result = await userLogic(input);
    if (result.success) { /* handle */ }
  };

  return <UserUI onAction={handleAction} />;
}
```

#### Check 6: Import Graph Analysis

Build an import graph and check for cycles:

**Allowed imports:**
- `.page.tsx` → `.logic.ts` ✅
- `.page.tsx` → `.ui.tsx` ✅
- `.page.tsx` → `.spec.ts` ✅
- `.logic.ts` → `.spec.ts` ✅
- `.ui.tsx` → `.spec.ts` ✅

**FORBIDDEN imports:**
- `.logic.ts` → `.ui.tsx` ❌
- `.logic.ts` → `.page.tsx` ❌
- `.ui.tsx` → `.logic.ts` ❌
- `.ui.tsx` → `.page.tsx` ❌
- `.spec.ts` → anything ❌ (should only export types)

**Detect cycles:**
- Check for circular dependencies
- Report violation with file paths

#### Check 7: Naming Consistency

Check that file names follow conventions:
- All files use same base name: `user-login.spec.ts`, `user-login.logic.ts`, etc.
- Base name is kebab-case
- Component names are PascalCase: `UserLogin`
- Function names are camelCase: `userLoginLogic`

**Violations:**
```
❌ user-login.spec.ts
❌ userLogin.logic.ts  // Inconsistent casing
❌ user_login.ui.tsx   // Underscores instead of hyphens
```

### Step 4: Generate Analysis Report

Create a detailed report with three severity levels:

#### 🔴 Critical Violations (Must Fix)

Violations that break SDD architecture:
- Missing required files (4-file structure incomplete)
- UI imports in logic files
- Logic implementations in UI files
- Forbidden import patterns

#### 🟡 Warnings (Should Fix)

Issues that weaken SDD but don't break it:
- Inconsistent naming
- Missing types in spec
- Overly complex page components
- Extra files in feature directories

#### 🟢 Suggestions (Nice to Have)

Improvements for better code quality:
- Add more types to spec
- Split large logic functions
- Improve UI component props
- Add JSDoc comments

### Step 5: Display Report

```markdown
# SDD Analysis Report

**Generated:** [timestamp]
**Scope:** [entire project / specific feature]
**Features Analyzed:** [N]

---

## 📊 Summary

| Category | Count | Status |
|----------|-------|--------|
| Features Analyzed | [N] | - |
| Complete Features | [N] | ✅ |
| Features with Violations | [N] | ❌ |
| Critical Issues | [N] | 🔴 |
| Warnings | [N] | 🟡 |
| Suggestions | [N] | 🟢 |

**Overall Compliance:** [percentage]%

---

## 🔴 Critical Violations

### Feature: `user-login`

**Location:** `src/domain/user-login/`

1. **Missing File: `user-login.spec.ts`**
   - Severity: Critical
   - Issue: 4-file structure incomplete
   - Fix: Create spec file with Input/Output interfaces

2. **Forbidden Import in Logic**
   - File: `user-login.logic.ts:3`
   - Code: `import React from 'react';`
   - Issue: Logic file imports UI library
   - Fix: Remove React import, keep logic pure

3. **Business Logic in UI Component**
   - File: `user-login.ui.tsx:15-25`
   - Code:
     ```typescript
     const validateEmail = (email) => {
       return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
     };
     ```
   - Issue: Email validation should be in logic layer
   - Fix: Move validation to `user-login.logic.ts`

---

## 🟡 Warnings

### Feature: `product-list`

1. **Inconsistent Naming**
   - Files: `productList.logic.ts` (camelCase)
   - Expected: `product-list.logic.ts` (kebab-case)
   - Fix: Rename file to match convention

2. **Extra File in Feature Directory**
   - File: `product-list/helpers.ts`
   - Issue: SDD expects only 4 files per feature
   - Suggestion: Move helpers to shared utilities or merge into logic

---

## 🟢 Suggestions

### Feature: `user-profile`

1. **Add Error Types**
   - File: `user-profile.spec.ts`
   - Suggestion: Define specific error types instead of generic string

2. **Split Large Logic Function**
   - File: `user-profile.logic.ts:45-150`
   - Suggestion: Function is 105 lines, consider splitting into smaller functions

---

## 📋 Feature-by-Feature Breakdown

### ✅ `user-registration` (100% compliant)
- ✅ All 4 files present
- ✅ No import violations
- ✅ Naming consistent
- ✅ Proper separation of concerns

### ⚠️ `user-login` (40% compliant - 3 critical issues)
- ❌ Missing spec file
- ❌ React import in logic
- ❌ Business logic in UI
- ✅ Page orchestration correct

### ✅ `product-list` (85% compliant - 1 warning)
- ✅ All 4 files present
- ✅ No import violations
- ⚠️ Inconsistent file naming
- ✅ Proper separation of concerns

---

## 🎯 Recommended Actions

### Immediate (Fix Critical Issues)

1. **Create missing spec files:**
   - `user-login.spec.ts`

2. **Remove forbidden imports:**
   - Remove `import React` from `user-login.logic.ts`

3. **Relocate business logic:**
   - Move email validation from UI to logic layer

### Short-term (Fix Warnings)

1. **Standardize naming:**
   - Rename `productList.logic.ts` → `product-list.logic.ts`

2. **Reorganize extra files:**
   - Move `helpers.ts` to `src/shared/utils/`

### Long-term (Suggestions)

1. **Improve type definitions** in spec files
2. **Refactor large functions** for better maintainability
3. **Add comprehensive error types**

---

## 📚 SDD Compliance Checklist

Use this checklist for each feature:

- [ ] All 4 files present (spec, logic, ui, page)
- [ ] Spec file: Interfaces only, no implementation
- [ ] Logic file: No React/UI imports
- [ ] Logic file: Pure functions, testable
- [ ] UI file: No business logic
- [ ] UI file: No API calls
- [ ] Page file: Connects UI + logic only
- [ ] No forbidden import patterns
- [ ] Consistent kebab-case naming
- [ ] Feature registered in `sdd-map.json`

---

## 🔧 Auto-Fix Available

For some violations, I can generate fixes automatically:

1. **Create missing spec files** - Generate template spec files
2. **Fix naming inconsistencies** - Rename files to kebab-case
3. **Update `sdd-map.json`** - Register untracked features

Would you like me to auto-fix any of these issues? (yes/no)
```

### Step 6: Offer Auto-Fix

If violations found, ask:
- "Would you like me to fix the critical issues automatically? (yes/no)"

**If yes:**
- Create missing files with templates
- Rename files to correct conventions
- Update `sdd-map.json`
- **DO NOT** modify code logic (too risky)
- Report what was fixed

**If no:**
- Provide manual fix instructions
- Exit command

### Step 7: Update Analysis History

If `sdd-map.json` exists, add analysis metadata:

```json
{
  "sdd": {
    ...existing...,
    "analysisHistory": [
      {
        "timestamp": "[ISO timestamp]",
        "scope": "entire-project" | "[feature-name]",
        "featuresAnalyzed": 5,
        "violations": {
          "critical": 3,
          "warnings": 2,
          "suggestions": 5
        },
        "compliance": "72%"
      }
    ]
  }
}
```

## Advanced Features

### Continuous Monitoring Mode

If user runs `/sdd.analyze --watch`:
- Monitor file changes in SDD features
- Re-analyze on save
- Show live compliance status

### Export Report

Generate `sdd-analysis-report.md` with the full report content for sharing.

### Integration with CI/CD

Generate exit codes:
- `0` = No violations
- `1` = Warnings only
- `2` = Critical violations found

## Important Notes

- **READ files**: This command must read actual file contents to detect violations
- **NO modifications** (unless user confirms auto-fix)
- **Detailed reports**: Provide line numbers and code snippets
- **Actionable**: Every violation should have a clear fix
- **Educational**: Explain WHY something is a violation

## Error Handling

**If file cannot be read:**
- Report as warning
- Skip analysis for that file
- Continue with others

**If parsing fails:**
- Report syntax errors
- Suggest fixing syntax first
- Skip detailed analysis

**If no SDD project found:**
- Offer to initialize with `/sdd.init-interactive`
- Or allow analyzing arbitrary directory
