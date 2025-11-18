---
description: Initialize SDD (Spec-Driven Development) structure through interactive questions
handoffs:
  - label: Generate Additional Feature
    agent: sdd.generate
    prompt: Generate a new SDD feature
  - label: Analyze Existing Code
    agent: sdd.analyze
    prompt: Analyze existing codebase for SDD patterns
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command initializes a project with Spec-Driven Development (SDD) structure through an interactive conversation. SDD separates concerns into 4 distinct file types:

- `.spec.ts` - **Interfaces ONLY** (Input/Output/Error types)
- `.logic.ts` - **Pure functions** (Business logic, NO UI imports)
- `.ui.tsx` - **Components ONLY** (Presentation, NO business logic)
- `.page.tsx` - **Orchestration** (Connects logic + UI)

### Execution Flow

1. **Interactive Discovery**:

   Ask the user the following questions one by one:

   a. **Service/Application Name**:
      ```
      What service or application are you building?
      Example: "Todo List Manager", "E-commerce Platform", "Analytics Dashboard"
      ```

   b. **Core Features** (3-5 features):
      ```
      What are the 3-5 core features?
      Example: "Create todo, Update todo, Delete todo, Filter todos, Mark complete"
      ```

   c. **For each feature** from the list:
      - **Input**: "What data does this feature need as input?"
      - **Output**: "What does this feature produce/return?"
      - **UI Requirements**: "What UI elements are needed? (form, list, buttons, etc.)"

2. **Domain Structure Proposal**:

   Based on the answers, propose a domain structure:

   ```
   src/
   └── {domain}/
       ├── {feature1}/
       │   ├── {feature1}.spec.ts
       │   ├── {feature1}.logic.ts
       │   ├── {feature1}.ui.tsx
       │   └── {feature1}.page.tsx
       ├── {feature2}/
       │   ├── {feature2}.spec.ts
       │   ├── {feature2}.logic.ts
       │   ├── {feature2}.ui.tsx
       │   └── {feature2}.page.tsx
       └── ...
   ```

   Wait for user confirmation before proceeding.

3. **Generate 4-File Structure** for each feature:

   Use these templates (replace placeholders with actual feature names):

   **a. {feature}.spec.ts**:
   ```typescript
   /**
    * {FEATURE_NAME} Specification
    *
    * This file contains ONLY type definitions - NO implementation.
    * Defines the contract between business logic and UI.
    */

   /**
    * Input data required for {feature_name}
    */
   export interface {FEATURE_NAME}Input {
     // TODO: Define input properties based on requirements
     // Example: id: string; name: string; etc.
   }

   /**
    * Output data returned from {feature_name}
    */
   export interface {FEATURE_NAME}Output {
     // TODO: Define output properties
     // Example: success: boolean; data: SomeType; etc.
   }

   /**
    * Error types that can occur during {feature_name}
    */
   export type {FEATURE_NAME}Error =
     | { type: 'validation'; message: string; field?: string }
     | { type: 'not_found'; message: string }
     | { type: 'runtime'; message: string; cause?: unknown };

   /**
    * Result type combining success and error cases
    */
   export type {FEATURE_NAME}Result =
     | { success: true; data: {FEATURE_NAME}Output }
     | { success: false; error: {FEATURE_NAME}Error };
   ```

   **b. {feature}.logic.ts**:
   ```typescript
   import type {
     {FEATURE_NAME}Input,
     {FEATURE_NAME}Output,
     {FEATURE_NAME}Result
   } from './{feature}.spec';

   /**
    * {FEATURE_NAME} Business Logic
    *
    * RULES:
    * - Pure function - NO side effects
    * - NO UI imports (React, components, etc.)
    * - NO direct external calls (pass dependencies as params)
    * - Fully testable in isolation
    *
    * @param input - The input data defined in spec
    * @returns Promise of result with success/error
    */
   export async function {featureName}Logic(
     input: {FEATURE_NAME}Input
   ): Promise<{FEATURE_NAME}Result> {
     // TODO: Implement business logic
     //
     // Key responsibilities:
     // 1. Validate input data
     // 2. Apply business rules
     // 3. Process data transformations
     // 4. Return structured output or error
     //
     // Example structure:
     // try {
     //   // Validation
     //   if (!input.someField) {
     //     return {
     //       success: false,
     //       error: { type: 'validation', message: '...', field: 'someField' }
     //     };
     //   }
     //
     //   // Business logic
     //   const result = processData(input);
     //
     //   return { success: true, data: result };
     // } catch (error) {
     //   return {
     //     success: false,
     //     error: { type: 'runtime', message: 'Failed to process', cause: error }
     //   };
     // }

     throw new Error('Not Implemented: {feature-name}');
   }
   ```

   **c. {feature}.ui.tsx**:
   ```typescript
   import type { {FEATURE_NAME}Input, {FEATURE_NAME}Output } from './{feature}.spec';

   /**
    * Props for {FEATURE_NAME} UI component
    */
   interface {FEATURE_NAME}Props extends {FEATURE_NAME}Input {
     onAction?: (result: {FEATURE_NAME}Output) => void;
     onError?: (error: Error) => void;
     isLoading?: boolean;
   }

   /**
    * {FEATURE_NAME} UI Component
    *
    * RULES:
    * - Presentation ONLY - NO business logic
    * - NO direct API calls or data processing
    * - Receives data via props
    * - Emits events via callbacks
    * - Fully controlled component
    */
   export function {FEATURE_NAME}UI(props: {FEATURE_NAME}Props) {
     const { onAction, onError, isLoading, ...inputData } = props;

     // TODO: Implement UI
     //
     // Guidelines:
     // - Use semantic HTML
     // - Handle loading/error states visually
     // - Keep component dumb (no logic)
     // - Emit user actions via callbacks
     //
     // Example:
     // return (
     //   <div className="{feature-name}">
     //     <h3>{FEATURE_NAME}</h3>
     //     {isLoading && <p>Loading...</p>}
     //     <form onSubmit={(e) => {
     //       e.preventDefault();
     //       onAction?.(/* form data */);
     //     }}>
     //       {/* Form fields */}
     //     </form>
     //   </div>
     // );

     return (
       <div className="{feature-name}">
         <h3>{FEATURE_NAME}</h3>
         <p>TODO: Implement UI for {JSON.stringify(inputData)}</p>
         <button onClick={() => onAction?.({} as {FEATURE_NAME}Output)} disabled={isLoading}>
           Execute
         </button>
       </div>
     );
   }
   ```

   **d. {feature}.page.tsx**:
   ```typescript
   import { useState } from 'react';
   import { {featureName}Logic } from './{feature}.logic';
   import { {FEATURE_NAME}UI } from './{feature}.ui';
   import type { {FEATURE_NAME}Input, {FEATURE_NAME}Output } from './{feature}.spec';

   /**
    * {FEATURE_NAME} Page
    *
    * RESPONSIBILITIES:
    * - Orchestrate UI and logic
    * - Manage state
    * - Handle async operations
    * - Error handling and user feedback
    */
   export function {FEATURE_NAME}Page() {
     const [isLoading, setIsLoading] = useState(false);
     const [error, setError] = useState<Error | null>(null);
     const [result, setResult] = useState<{FEATURE_NAME}Output | null>(null);

     const handleAction = async (input: {FEATURE_NAME}Input) => {
       setIsLoading(true);
       setError(null);

       try {
         // Call business logic
         const response = await {featureName}Logic(input);

         if (response.success) {
           setResult(response.data);
           // TODO: Handle success (show message, redirect, etc.)
         } else {
           setError(new Error(response.error.message));
           // TODO: Handle error display
         }
       } catch (err) {
         setError(err instanceof Error ? err : new Error('Unknown error'));
       } finally {
         setIsLoading(false);
       }
     };

     const handleError = (err: Error) => {
       setError(err);
       // TODO: Error logging/reporting
     };

     // TODO: Prepare input data for UI component
     const inputData: {FEATURE_NAME}Input = {
       // Map state or props to input
     };

     return (
       <div className="{feature-name}-page">
         {error && (
           <div className="error-message">
             Error: {error.message}
           </div>
         )}

         {result && (
           <div className="success-message">
             Success! {/* Display result */}
           </div>
         )}

         <{FEATURE_NAME}UI
           {...inputData}
           onAction={handleAction}
           onError={handleError}
           isLoading={isLoading}
         />
       </div>
     );
   }
   ```

4. **Generate sdd-map.json**:

   Create a project structure map at the root:

   ```json
   {
     "version": "1.0.0",
     "created": "YYYY-MM-DD",
     "projectName": "{SERVICE_NAME}",
     "architecture": "SDD",
     "structure": {
       "src": {
         "{domain}": {
           "{feature1}": {
             "spec": "src/{domain}/{feature1}/{feature1}.spec.ts",
             "logic": "src/{domain}/{feature1}/{feature1}.logic.ts",
             "ui": "src/{domain}/{feature1}/{feature1}.ui.tsx",
             "page": "src/{domain}/{feature1}/{feature1}.page.tsx"
           }
         }
       }
     },
     "features": [
       {
         "name": "{feature1}",
         "domain": "{domain}",
         "status": "stub",
         "files": {
           "spec": "src/{domain}/{feature1}/{feature1}.spec.ts",
           "logic": "src/{domain}/{feature1}/{feature1}.logic.ts",
           "ui": "src/{domain}/{feature1}/{feature1}.ui.tsx",
           "page": "src/{domain}/{feature1}/{feature1}.page.tsx"
         }
       }
     ],
     "sddRules": {
       "separation": "Strict separation between spec, logic, UI, and orchestration",
       "noMixing": "Never mix business logic in UI components",
       "pureFunctions": "Logic functions must be pure and testable",
       "typeFirst": "Define types in .spec.ts before implementation"
     }
   }
   ```

5. **Update .cursorrules** (or create if not exists):

   Append SDD rules to the project's `.cursorrules` file:

   ```markdown
   ## SDD (Spec-Driven Development) Rules

   ### File Structure
   - `.spec.ts` - Type definitions ONLY (Input/Output/Error interfaces)
   - `.logic.ts` - Pure business logic functions, NO UI imports
   - `.ui.tsx` - Presentation components ONLY, NO business logic
   - `.page.tsx` - Orchestration layer (connects UI + logic, manages state)

   ### Core Principles
   1. **Type-First Development**: Define interfaces in `.spec.ts` before implementation
   2. **Pure Logic**: Business logic in `.logic.ts` must be pure, testable, NO side effects
   3. **Dumb Components**: UI components receive data via props, emit events via callbacks
   4. **Single Responsibility**: Each file type has ONE clear purpose
   5. **No Mixing**: NEVER put business logic in UI, NEVER import UI in logic

   ### Development Workflow
   1. Start with `.spec.ts` - define the contract (Input/Output/Error types)
   2. Implement `.logic.ts` - write testable business logic
   3. Build `.ui.tsx` - create presentation component
   4. Connect in `.page.tsx` - orchestrate logic + UI with state management

   ### Validation Rules
   - `.spec.ts` files must NOT contain implementations (only types/interfaces)
   - `.logic.ts` files must NOT import from React or UI libraries
   - `.ui.tsx` files must NOT contain business logic or calculations
   - `.page.tsx` files must handle state, async, and orchestration ONLY

   ### Testing Strategy
   - Test `.logic.ts` in isolation with unit tests
   - Test `.ui.tsx` with component tests (props/events)
   - Test `.page.tsx` with integration tests (user flows)
   ```

6. **Create README.sdd.md**:

   Generate a quick reference guide:

   ```markdown
   # SDD (Spec-Driven Development) Guide

   ## Project Structure

   ```
   src/
   └── {domain}/
       └── {feature}/
           ├── {feature}.spec.ts   # Types & Interfaces
           ├── {feature}.logic.ts  # Business Logic
           ├── {feature}.ui.tsx    # UI Component
           └── {feature}.page.tsx  # Orchestration
   ```

   ## Quick Start

   ### 1. Define the Spec (Contract)
   Start by defining your types in `{feature}.spec.ts`:
   - Input interface
   - Output interface
   - Error types

   ### 2. Implement Logic
   Write pure business logic in `{feature}.logic.ts`:
   - Accept typed input
   - Return typed output/errors
   - NO UI dependencies

   ### 3. Build UI
   Create presentation component in `{feature}.ui.tsx`:
   - Controlled component
   - Props-driven
   - Emit events via callbacks

   ### 4. Orchestrate
   Connect everything in `{feature}.page.tsx`:
   - State management
   - Call logic functions
   - Pass data to UI
   - Handle async operations

   ## Commands

   - `/sdd.init-interactive` - Initialize SDD structure (this command)
   - `/sdd.init-from-doc` - Generate from requirements document
   - `/sdd.generate [feature]` - Add a new feature
   - `/sdd.analyze` - Analyze existing code for SDD compliance

   ## Rules

   ✅ **DO**:
   - Define types first in `.spec.ts`
   - Keep logic pure and testable
   - Make UI components dumb
   - Test each layer independently

   ❌ **DON'T**:
   - Mix business logic in UI components
   - Import React/UI libraries in `.logic.ts`
   - Put implementation in `.spec.ts`
   - Skip the spec file

   ## Example Feature: CreateTodo

   See `sdd-map.json` for the complete structure map.
   ```

7. **Final Report**:

   After generating all files, provide a summary:

   ```
   ✅ SDD Initialization Complete!

   Generated Structure:
   - Domain: {domain}
   - Features: {count}

   Files Created:
   - {count × 4} feature files (.spec.ts, .logic.ts, .ui.tsx, .page.tsx)
   - sdd-map.json (project structure map)
   - .cursorrules (updated with SDD rules)
   - README.sdd.md (quick reference)

   Next Steps:
   1. Review the generated structure in sdd-map.json
   2. Read README.sdd.md for development workflow
   3. Start implementing by filling in the TODO sections
   4. Run `/sdd.generate [feature]` to add more features
   5. Run `/sdd.analyze` to check SDD compliance

   🚀 Start with the .spec.ts files to define your contracts!
   ```

## Important Notes

- This command creates STUB files with TODO markers
- Business logic throws "Not Implemented" errors until filled in
- UI components show placeholder content
- The structure is ready for incremental development
- No API keys required - uses Claude Code's LLM engine
- All prompts are processed by the current conversation context

## Error Handling

If any step fails:
1. Report the specific error
2. Show which files were successfully created
3. Provide guidance on manual fixes
4. Suggest retrying the failed step

## Validation

After file generation:
1. Verify all 4 files exist for each feature
2. Check that sdd-map.json is valid JSON
3. Confirm .cursorrules was updated
4. Validate no business logic leaked into UI files
5. Confirm no UI imports in logic files
