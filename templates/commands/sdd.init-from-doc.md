---
description: Initialize SDD project from a requirements document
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

This command initializes a Spec-Driven Development (SDD) project by analyzing a requirements document. It automatically extracts features and generates the 4-file structure for each feature.

### Step 1: Locate Requirements Document

**If user provided a file path in arguments:**
- Use that path directly
- Example: `/sdd.init-from-doc requirements.md`

**If no path provided:**
- Look for common requirement files in the current directory:
  - `requirements.md`
  - `REQUIREMENTS.md`
  - `requirements.txt`
  - `README.md`
  - `spec.md`
  - `SPEC.md`
  - `docs/requirements.md`

**If found:**
- Confirm with user: "Found `[filename]`. Should I use this? (yes/no)"

**If not found:**
- Ask user: "Please provide the path to your requirements document:"
- Wait for user response

### Step 2: Read and Analyze Document

Read the requirements document and extract:

1. **Project Information:**
   - Project name
   - Project description/purpose
   - Technology stack (if mentioned)

2. **Features:**
   - Identify distinct features/modules
   - Look for:
     - Numbered lists (1. Feature A, 2. Feature B)
     - Headings (## User Management, ## Payment Processing)
     - User stories ("As a user, I want to...")
     - Functional requirements
   - Extract 3-10 core features

3. **User Actions per Feature:**
   - For each feature, identify actions:
     - CRUD operations (create, read, update, delete)
     - Search/filter operations
     - Export/import operations
     - Custom actions

4. **Data Entities:**
   - Identify key entities mentioned (User, Product, Order, etc.)
   - Extract field names if mentioned

### Step 3: Present Analysis to User

Display extracted information:

```markdown
📄 Analysis of [filename]:

**Project:** [Project Name]
**Description:** [Brief description]

**Extracted Features:**

1. **[Feature 1 Name]**
   - Actions: [action1, action2, action3]
   - Entities: [Entity1, Entity2]

2. **[Feature 2 Name]**
   - Actions: [action1, action2]
   - Entities: [Entity1]

...

**Proposed Directory Structure:**
```
src/
  domain/
    [feature1]/
      [feature1].spec.ts
      [feature1].logic.ts
      [feature1].ui.tsx
      [feature1].page.tsx
    [feature2]/
      ...
```

**Does this look correct? (yes/no/modify)**
```

**Wait for user response:**
- **yes**: Proceed to Step 4
- **no**: Ask "What should I change?" and adjust
- **modify**: Ask which features to add/remove/change

### Step 4: Generate Files

For **each feature**, create all 4 files using the templates from `/sdd.init-interactive`.

**Key Differences:**
- Pre-fill more details from requirements doc
- Add extracted actions as TODO comments
- Include entity fields in interfaces (if found)

#### Enhanced Template: `[feature-name].spec.ts`

```typescript
/**
 * [FEATURE_NAME] Specification
 *
 * Generated from: [requirements file]
 * Feature Description: [extracted description]
 *
 * This file contains ONLY TypeScript interfaces and types.
 */

/**
 * Input data for [FEATURE_NAME]
 *
 * Actions: [action1, action2, action3]
 */
export interface [FEATURE_NAME]Input {
  // TODO: Define input properties
  // Based on requirements, consider:
  // [field1]: [type]; // From [entity]
  // [field2]: [type]; // From [entity]
}

/**
 * Output from [FEATURE_NAME]
 */
export interface [FEATURE_NAME]Output {
  // TODO: Define output properties
  // Consider:
  // result: [Entity];
  // metadata?: { count: number; timestamp: Date };
}

/**
 * Error types for [FEATURE_NAME]
 */
export type [FEATURE_NAME]Error =
  | { type: 'validation'; message: string; field?: string }
  | { type: 'runtime'; message: string }
  | { type: 'network'; message: string; statusCode?: number }
  | { type: 'not-found'; message: string; id?: string };

/**
 * Result type
 */
export type [FEATURE_NAME]Result =
  | { success: true; data: [FEATURE_NAME]Output }
  | { success: false; error: [FEATURE_NAME]Error };
```

#### Enhanced Template: `[feature-name].logic.ts`

```typescript
import type {
  [FEATURE_NAME]Input,
  [FEATURE_NAME]Result
} from './[feature-name].spec';

/**
 * [FEATURE_NAME] Business Logic
 *
 * Requirements Reference: [section from doc]
 *
 * Implements: [action1, action2, action3]
 */
export async function [featureName]Logic(
  input: [FEATURE_NAME]Input
): Promise<[FEATURE_NAME]Result> {
  // TODO: Implement the following actions:
  // 1. [action1] - [brief description]
  // 2. [action2] - [brief description]
  // 3. [action3] - [brief description]

  // Validation
  // TODO: Validate required fields from requirements

  // Business Logic
  // TODO: Implement core functionality

  throw new Error('Not Implemented: [feature-name] logic');
}
```

Use the same UI and Page templates as `/sdd.init-interactive`.

### Step 5: Generate Enhanced `sdd-map.json`

```json
{
  "sdd": {
    "version": "1.0.0",
    "projectName": "[Extracted Project Name]",
    "description": "[Extracted Description]",
    "source": {
      "type": "requirements-doc",
      "file": "[path to requirements file]",
      "analyzedAt": "[ISO timestamp]"
    },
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
          "description": "[extracted description]",
          "files": {
            "spec": "[feature1].spec.ts",
            "logic": "[feature1].logic.ts",
            "ui": "[feature1].ui.tsx",
            "page": "[feature1].page.tsx"
          },
          "actions": ["action1", "action2"],
          "entities": ["Entity1", "Entity2"],
          "requirementsRef": "[section/line numbers from doc]"
        }
      ]
    },
    "rules": {
      "separation": "strict",
      "fileTypes": 4,
      "noMixing": true
    },
    "traceability": {
      "requirementsDoc": "[filename]",
      "features": {
        "[feature1]": {
          "source": "[requirements section]",
          "extracted": "[timestamp]"
        }
      }
    }
  }
}
```

### Step 6: Update `.cursorrules`

Append the same SDD rules as in `/sdd.init-interactive`, plus:

```markdown
### Requirements Traceability

This project was initialized from: `[requirements file]`

Each feature maps to specific requirements sections:
- [Feature 1] → [Section X]
- [Feature 2] → [Section Y]

See `sdd-map.json` for full traceability matrix.

When implementing features, refer back to the original requirements document to ensure alignment.
```

### Step 7: Generate Traceability Report

Create `sdd-traceability.md`:

```markdown
# SDD Requirements Traceability Report

**Generated:** [timestamp]
**Source:** [requirements file]

## Requirements Coverage

| Requirement | Feature | Files | Status |
|-------------|---------|-------|--------|
| [Req 1] | [Feature1] | 4 files | 🔄 Not Implemented |
| [Req 2] | [Feature2] | 4 files | 🔄 Not Implemented |

## Feature Breakdown

### [Feature 1 Name]

**Requirement Source:** [Section/Line from doc]

**Description:** [Extracted description]

**Files:**
- ✅ `src/domain/[feature1]/[feature1].spec.ts`
- ✅ `src/domain/[feature1]/[feature1].logic.ts`
- ✅ `src/domain/[feature1]/[feature1].ui.tsx`
- ✅ `src/domain/[feature1]/[feature1].page.tsx`

**Actions to Implement:**
1. [ ] [action1]
2. [ ] [action2]
3. [ ] [action3]

---

### [Feature 2 Name]

...

## Next Steps

1. Review `sdd-map.json` for full project structure
2. Implement TODOs in each `.logic.ts` file
3. Build UI components in `.ui.tsx` files
4. Connect everything in `.page.tsx` files
5. Check off actions as you complete them
6. Use `/sdd.analyze` to verify SDD compliance
```

### Step 8: Summary

```
✅ SDD Project Initialized from Requirements Document!

📄 Source Document: [filename]

📁 Generated Files:
   - [N] features × 4 files = [N*4] files
   - sdd-map.json
   - sdd-traceability.md
   - .cursorrules (updated)

📋 Features Created:
   1. [Feature 1] (from [section])
   2. [Feature 2] (from [section])
   ...

🔗 Traceability:
   - Each feature maps back to requirements
   - See sdd-traceability.md for details

🎯 Next Steps:
   1. Review sdd-traceability.md
   2. Verify feature extraction is correct
   3. Implement TODOs in generated files
   4. Use /sdd.generate to add more features
   5. Use /sdd.analyze to check compliance

💡 SDD Rules Active:
   - Check .cursorrules for guidelines
   - All features follow 4-file pattern
   - Strict separation enforced
```

## Intelligence Guidelines

When analyzing requirements documents:

1. **Be Smart About Extraction:**
   - Look for verbs (create, update, delete, view, search, filter)
   - Identify nouns as entities (User, Product, Order)
   - Recognize patterns (CRUD, workflows, data flows)

2. **Handle Ambiguity:**
   - If unclear, extract conservatively
   - Ask user for clarification
   - Provide options: "I found 2 possible interpretations..."

3. **Feature Granularity:**
   - Prefer smaller, focused features over large monoliths
   - One feature ≈ one user story or use case
   - Bad: "User Management" (too broad)
   - Good: "User Registration", "User Login", "User Profile Edit"

4. **Entity Recognition:**
   - Look for repeated nouns
   - Identify relationships (User has Orders, Order contains Items)
   - Pre-fill interface fields when obvious

5. **Action Extraction:**
   - Map user goals to actions
   - "Users can view their order history" → `getOrderHistory`
   - "Users can cancel orders" → `cancelOrder`

## Error Handling

**If requirements doc is too vague:**
- Extract what you can
- Mark unclear areas with `// TODO: Clarify - [question]`
- List questions for user at the end

**If no features found:**
- Ask user to point out specific sections
- Offer to switch to `/sdd.init-interactive`

**If too many features (>15):**
- Ask user: "Found [N] features. Should I generate all, or focus on core features first?"
- Suggest phased approach

## Important Notes

- **NO API calls**: Parse the document only, no external calls
- **Automatic extraction**: Minimize user questions (unlike interactive mode)
- **Traceability**: Maintain link from code back to requirements
- **Validation**: Always confirm extraction before generating files
