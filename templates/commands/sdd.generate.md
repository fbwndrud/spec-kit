---
description: Generate a new SDD feature with all 4 file types
handoffs:
  - label: Analyze Code
    agent: sdd.analyze
    prompt: Analyze the newly generated feature for SDD compliance
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command adds a new feature to an existing SDD project by generating all 4 required files (spec, logic, UI, page).

### Execution Flow

1. **Verify SDD Project**:

   a. Check if `sdd-map.json` exists in the project root
      - If not found: ERROR "Not an SDD project. Run `/sdd.init-interactive` or `/sdd.init-from-doc` first"
      - If found: Load and parse the existing structure

   b. Display current project structure:
      ```
      Current SDD Project: {PROJECT_NAME}
      Existing domains: {DOMAIN_LIST}
      Existing features: {FEATURE_COUNT}
      ```

2. **Feature Input**:

   a. Parse the user's input from `{ARGS}`:
      - Feature name/description should be in the arguments
      - Example: `/sdd.generate CreateInvoice` or `/sdd.generate "Add payment processing"`

   b. If no input provided:
      - Ask: "What feature would you like to add?"
      - Wait for user response

   c. Extract/clarify:
      - **Feature name**: Action-oriented (e.g., "CreateUser", "ProcessPayment", "FilterResults")
      - **Domain**: Which existing domain, or create new?
        - Show list of existing domains from sdd-map.json
        - Ask: "Add to existing domain or create new? [existing domain name / new: {name}]"

3. **Feature Requirements Gathering**:

   Ask focused questions:

   a. **Input Requirements**:
      ```
      What data does this feature need as input?
      Examples:
      - User form data (name, email, password)
      - Search criteria (keywords, filters)
      - Item ID to process
      ```

   b. **Output Requirements**:
      ```
      What should this feature return/produce?
      Examples:
      - Created user object with ID
      - List of search results
      - Success/failure status
      ```

   c. **Business Rules** (optional):
      ```
      Any validation rules or business logic?
      Examples:
      - Email must be unique
      - Password minimum 8 characters
      - Only authenticated users can access
      (Press Enter to skip if none)
      ```

   d. **UI Requirements**:
      ```
      What UI elements are needed?
      Examples:
      - Form with name, email, password fields
      - Table displaying results
      - Button to trigger action
      - Loading spinner
      (Press Enter for minimal placeholder UI)
      ```

   e. **Error Scenarios**:
      ```
      What errors could occur?
      Examples:
      - Validation failures
      - Duplicate entries
      - Not found
      - Unauthorized access
      (Press Enter for default errors: validation, not_found, runtime)
      ```

4. **Structure Confirmation**:

   Show the proposed structure:

   ```
   Adding Feature: {FEATURE_NAME}
   Domain: {DOMAIN}

   Files to create:
   - src/{domain}/{feature}/{feature}.spec.ts
   - src/{domain}/{feature}/{feature}.logic.ts
   - src/{domain}/{feature}/{feature}.ui.tsx
   - src/{domain}/{feature}/{feature}.page.tsx

   Proceed? (yes/modify/cancel)
   ```

5. **Generate 4-File Structure**:

   Use the same templates as `sdd.init-interactive.md`, but customized with user's input:

   **a. {feature}.spec.ts** - With specific types from user input:

   ```typescript
   /**
    * {FEATURE_NAME} Specification
    *
    * Generated: {TIMESTAMP}
    * Domain: {DOMAIN}
    *
    * This file contains ONLY type definitions - NO implementation.
    */

   /**
    * Input data for {feature_name}
    *
    * Required fields:
    * {LIST_FROM_USER_INPUT}
    */
   export interface {FEATURE_NAME}Input {
     // Generated from requirements
     {PROPERTIES_BASED_ON_INPUT_REQS}
   }

   /**
    * Output data from {feature_name}
    *
    * Returns:
    * {LIST_FROM_USER_OUTPUT}
    */
   export interface {FEATURE_NAME}Output {
     // Generated from expected outcomes
     {PROPERTIES_BASED_ON_OUTPUT_REQS}
   }

   /**
    * Error types for {feature_name}
    *
    * Possible errors:
    * {LIST_FROM_USER_ERROR_SCENARIOS}
    */
   export type {FEATURE_NAME}Error =
     | { type: 'validation'; message: string; field?: string }
     | { type: 'not_found'; message: string }
     {ADDITIONAL_ERROR_TYPES_FROM_INPUT}
     | { type: 'runtime'; message: string; cause?: unknown };

   export type {FEATURE_NAME}Result =
     | { success: true; data: {FEATURE_NAME}Output }
     | { success: false; error: {FEATURE_NAME}Error };
   ```

   **b. {feature}.logic.ts** - With business rules as comments:

   ```typescript
   import type {
     {FEATURE_NAME}Input,
     {FEATURE_NAME}Output,
     {FEATURE_NAME}Result
   } from './{feature}.spec';

   /**
    * {FEATURE_NAME} Business Logic
    *
    * Generated: {TIMESTAMP}
    *
    * Business Rules:
    * {BUSINESS_RULES_FROM_USER_INPUT}
    */
   export async function {featureName}Logic(
     input: {FEATURE_NAME}Input
   ): Promise<{FEATURE_NAME}Result> {
     // TODO: Implement business logic
     //
     // Required validations:
     // {VALIDATION_RULES_FROM_INPUT}
     //
     // Processing steps:
     // 1. Validate input
     // 2. Apply business rules
     // 3. {ADDITIONAL_STEPS_BASED_ON_REQS}
     // 4. Return result
     //
     // Expected output:
     // {OUTPUT_DESCRIPTION}

     throw new Error('Not Implemented: {feature-name}');
   }
   ```

   **c. {feature}.ui.tsx** - With UI elements from requirements:

   ```typescript
   import type { {FEATURE_NAME}Input, {FEATURE_NAME}Output } from './{feature}.spec';

   interface {FEATURE_NAME}Props extends {FEATURE_NAME}Input {
     onAction?: (result: {FEATURE_NAME}Output) => void;
     onError?: (error: Error) => void;
     isLoading?: boolean;
   }

   /**
    * {FEATURE_NAME} UI Component
    *
    * Generated: {TIMESTAMP}
    *
    * UI Requirements:
    * {UI_ELEMENTS_FROM_USER_INPUT}
    */
   export function {FEATURE_NAME}UI(props: {FEATURE_NAME}Props) {
     const { onAction, onError, isLoading, ...inputData } = props;

     // TODO: Implement UI
     //
     // Required elements:
     // {UI_ELEMENT_LIST}
     //
     // User interactions:
     // - {INTERACTION_1}
     // - {INTERACTION_2}

     return (
       <div className="{feature-name}">
         <h3>{FEATURE_NAME}</h3>
         {isLoading && <p>Loading...</p>}

         {/* TODO: Add UI elements:
             {UI_ELEMENTS_FROM_USER_INPUT}
         */}

         <div>
           <p>Input: {JSON.stringify(inputData)}</p>
           <button onClick={() => onAction?.({} as {FEATURE_NAME}Output)} disabled={isLoading}>
             Execute
           </button>
         </div>
       </div>
     );
   }
   ```

   **d. {feature}.page.tsx** - Standard orchestration template:

   ```typescript
   import { useState } from 'react';
   import { {featureName}Logic } from './{feature}.logic';
   import { {FEATURE_NAME}UI } from './{feature}.ui';
   import type { {FEATURE_NAME}Input, {FEATURE_NAME}Output } from './{feature}.spec';

   /**
    * {FEATURE_NAME} Page
    *
    * Generated: {TIMESTAMP}
    * Orchestrates UI and business logic for {feature_name}
    */
   export function {FEATURE_NAME}Page() {
     const [isLoading, setIsLoading] = useState(false);
     const [error, setError] = useState<Error | null>(null);
     const [result, setResult] = useState<{FEATURE_NAME}Output | null>(null);

     const handleAction = async (input: {FEATURE_NAME}Input) => {
       setIsLoading(true);
       setError(null);

       try {
         const response = await {featureName}Logic(input);

         if (response.success) {
           setResult(response.data);
           // TODO: Handle success (notifications, navigation, etc.)
         } else {
           setError(new Error(response.error.message));
           // TODO: Handle specific error types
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

     // TODO: Prepare input data for UI
     const inputData: {FEATURE_NAME}Input = {
       // Initialize with default values or from props/state
     };

     return (
       <div className="{feature-name}-page">
         {error && (
           <div className="error-message" role="alert">
             Error: {error.message}
           </div>
         )}

         {result && (
           <div className="success-message" role="status">
             Success! {/* Display result data */}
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

6. **Update sdd-map.json**:

   Add the new feature to the existing map:

   ```json
   {
     "version": "1.0.0",
     "updated": "YYYY-MM-DD HH:MM:SS",
     "projectName": "{EXISTING_PROJECT_NAME}",
     "architecture": "SDD",
     "structure": {
       "src": {
         "{domain}": {
           // ... existing features ...
           "{new_feature}": {
             "spec": "src/{domain}/{new_feature}/{new_feature}.spec.ts",
             "logic": "src/{domain}/{new_feature}/{new_feature}.logic.ts",
             "ui": "src/{domain}/{new_feature}/{new_feature}.ui.tsx",
             "page": "src/{domain}/{new_feature}/{new_feature}.page.tsx"
           }
         }
       }
     },
     "features": [
       // ... existing features ...
       {
         "name": "{new_feature}",
         "domain": "{domain}",
         "status": "stub",
         "createdAt": "YYYY-MM-DD HH:MM:SS",
         "files": {
           "spec": "src/{domain}/{new_feature}/{new_feature}.spec.ts",
           "logic": "src/{domain}/{new_feature}/{new_feature}.logic.ts",
           "ui": "src/{domain}/{new_feature}/{new_feature}.ui.tsx",
           "page": "src/{domain}/{new_feature}/{new_feature}.page.tsx"
         },
         "requirements": {
           "input": "{USER_INPUT_REQS}",
           "output": "{USER_OUTPUT_REQS}",
           "businessRules": ["{RULE_1}", "{RULE_2}"],
           "uiElements": ["{ELEMENT_1}", "{ELEMENT_2}"]
         }
       }
     ]
   }
   ```

7. **Verify .cursorrules**:

   Check if SDD rules exist in `.cursorrules`:
   - If not present: Append SDD rules (same as in init commands)
   - If present: Skip (no need to duplicate)

8. **Final Report**:

   ```
   ✅ Feature Generated Successfully!

   Feature: {FEATURE_NAME}
   Domain: {DOMAIN}

   Files Created:
   ✓ src/{domain}/{feature}/{feature}.spec.ts
   ✓ src/{domain}/{feature}/{feature}.logic.ts
   ✓ src/{domain}/{feature}/{feature}.ui.tsx
   ✓ src/{domain}/{feature}/{feature}.page.tsx

   Updated:
   ✓ sdd-map.json (feature added)

   Next Steps:
   1. Fill in the TODO sections in each file
   2. Start with {feature}.spec.ts to finalize types
   3. Implement business logic in {feature}.logic.ts
   4. Build UI in {feature}.ui.tsx
   5. Connect everything in {feature}.page.tsx
   6. Run `/sdd.analyze` to validate compliance

   🚀 Feature stub ready for implementation!
   ```

## Advanced Options

### Quick Mode

If user provides comprehensive input upfront:

```
/sdd.generate CreateUser --domain auth --input "name, email, password" --output "user object with id" --ui "registration form"
```

Parse flags and generate without additional questions.

### From Template

If similar feature exists:

```
/sdd.generate UpdateUser --based-on CreateUser
```

Copy structure from existing feature and adapt.

## Validation

After generation:

1. **File System Check**:
   - Verify all 4 files were created
   - Check files are in correct directory structure
   - Validate file contents are not empty

2. **SDD Compliance Check**:
   - `.spec.ts` has no implementations (only types/interfaces)
   - `.logic.ts` has no UI imports
   - `.ui.tsx` has no business logic
   - `.page.tsx` imports from both logic and UI

3. **Map Consistency**:
   - `sdd-map.json` is valid JSON
   - New feature is listed in features array
   - File paths in map match actual files
   - Domain exists in structure

4. **Naming Conventions**:
   - PascalCase for types (e.g., `CreateUserInput`)
   - camelCase for functions (e.g., `createUserLogic`)
   - kebab-case for CSS classes (e.g., `create-user`)
   - File names match feature name

## Error Handling

If generation fails:

1. **Partial Creation**:
   - Report which files were created successfully
   - Offer to retry missing files
   - Do NOT update sdd-map.json until all 4 files exist

2. **Domain Not Found**:
   - If specified domain doesn't exist, offer to create it
   - Ask for confirmation before creating new domain

3. **Name Conflicts**:
   - If feature already exists, show existing files
   - Offer options:
     - Overwrite (with backup)
     - Choose different name
     - Cancel operation

4. **Invalid Input**:
   - If requirements are too vague, ask for clarification
   - Provide examples of good requirements
   - Allow user to refine input

## Integration with Existing Features

This command integrates well with:

- `/sdd.init-interactive` - Initialize project first
- `/sdd.init-from-doc` - Or initialize from document
- `/sdd.analyze` - Validate after generation
- `/speckit.implement` - Implement the generated stubs

## Notes

- Always check for `sdd-map.json` to verify it's an SDD project
- Preserve existing project structure and conventions
- Generate type-safe code with proper TypeScript types
- Include comprehensive TODO comments for implementation guidance
- Maintain consistency with existing features
- Update map file atomically (all files or none)
