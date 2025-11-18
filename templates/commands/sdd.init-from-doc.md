---
description: Initialize SDD structure from a requirements document
handoffs:
  - label: Generate Additional Feature
    agent: sdd.generate
    prompt: Generate a new SDD feature
  - label: Analyze Generated Code
    agent: sdd.analyze
    prompt: Analyze the generated SDD structure
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

This command reads a requirements document and automatically generates a complete SDD (Spec-Driven Development) structure with all 4 file types for each identified feature.

### Execution Flow

1. **Document Input**:

   a. If the user provided a file path in `{ARGS}`:
      - Read the specified file (e.g., `requirements.md`, `PRD.md`, `SPEC.txt`)
      - Validate that the file exists and is readable

   b. If no file path provided:
      - Ask: "Which requirements document should I read? (e.g., requirements.md, docs/PRD.md)"
      - Wait for user response
      - Read the specified file

   c. Supported formats:
      - Markdown (`.md`)
      - Text (`.txt`)
      - Rich text formats with readable content

2. **Document Analysis**:

   Extract the following information from the document:

   a. **Project/Service Name**:
      - Look for headings like "Project:", "Application:", "Service:"
      - Extract from title or introduction
      - If not found, ask user to specify

   b. **Domain/Module Identification**:
      - Identify logical groupings (e.g., "User Management", "Payment", "Analytics")
      - Look for section headings, feature categories
      - Common patterns: "Features", "Modules", "Components", "Capabilities"

   c. **Feature Extraction**:
      For each feature, identify:
      - **Feature Name**: Clear, actionable name (e.g., "Create User", "Process Payment")
      - **Input Requirements**: What data/parameters are needed
      - **Output Expectations**: What the feature produces/returns
      - **UI Requirements**: Forms, displays, interactions mentioned
      - **Business Rules**: Validation, constraints, logic described

   d. **Data Entities**:
      - Extract mentioned entities (User, Product, Order, etc.)
      - Identify relationships between entities
      - Note key properties/attributes

   e. **Error Scenarios**:
      - Identify mentioned error cases
      - Look for validation rules
      - Note edge cases and constraints

3. **Structure Proposal**:

   Based on the analysis, propose a domain structure:

   ```
   src/
   └── {domain}/
       ├── {feature1}/
       │   ├── {feature1}.spec.ts
       │   ├── {feature1}.logic.ts
       │   ├── {feature1}.ui.tsx
       │   └── {feature1}.page.tsx
       ├── {feature2}/
       │   └── ...
       └── ...
   ```

   Show the user:
   - Identified domains
   - Extracted features per domain
   - Suggested file structure

   Ask: "Does this structure match your requirements? (yes/modify/cancel)"

   - **yes**: Proceed to generation
   - **modify**: Allow user to adjust domains/features
   - **cancel**: Stop execution

4. **Generate 4-File Structure** for each feature:

   For each identified feature, use the same templates as in `sdd.init-interactive.md`, but with:

   **Enhanced .spec.ts generation**:
   - Extract input/output types from document requirements
   - Define specific error types based on mentioned validation/constraints
   - Add JSDoc comments referencing the original requirements

   ```typescript
   /**
    * {FEATURE_NAME} Specification
    *
    * Based on requirements from: {DOCUMENT_PATH}
    * Section: {RELEVANT_SECTION}
    *
    * This file contains ONLY type definitions - NO implementation.
    */

   /**
    * Input data for {feature_name}
    *
    * Requirements:
    * {EXTRACTED_INPUT_REQUIREMENTS}
    */
   export interface {FEATURE_NAME}Input {
     // Auto-generated from document analysis
     // {list properties extracted from requirements}
   }

   /**
    * Output data from {feature_name}
    *
    * Expected outcomes:
    * {EXTRACTED_OUTPUT_REQUIREMENTS}
    */
   export interface {FEATURE_NAME}Output {
     // Auto-generated from document analysis
     // {list properties based on expected outcomes}
   }

   /**
    * Error types for {feature_name}
    *
    * Identified error scenarios:
    * {EXTRACTED_ERROR_CASES}
    */
   export type {FEATURE_NAME}Error =
     // Auto-generated error types based on document
     | { type: 'validation'; message: string; field?: string }
     | { type: 'not_found'; message: string }
     // Add specific error types mentioned in requirements
     | { type: 'runtime'; message: string; cause?: unknown };

   export type {FEATURE_NAME}Result =
     | { success: true; data: {FEATURE_NAME}Output }
     | { success: false; error: {FEATURE_NAME}Error };
   ```

   **Enhanced .logic.ts generation**:
   - Include business rules from document as comments
   - Add validation logic stubs based on constraints
   - Reference specific requirements

   ```typescript
   import type {
     {FEATURE_NAME}Input,
     {FEATURE_NAME}Output,
     {FEATURE_NAME}Result
   } from './{feature}.spec';

   /**
    * {FEATURE_NAME} Business Logic
    *
    * Requirements from {DOCUMENT_PATH}:
    * {SUMMARIZED_BUSINESS_RULES}
    *
    * Business Rules:
    * {LIST_OF_EXTRACTED_RULES}
    */
   export async function {featureName}Logic(
     input: {FEATURE_NAME}Input
   ): Promise<{FEATURE_NAME}Result> {
     // TODO: Implement based on requirements
     //
     // Required validations (from document):
     // {EXTRACTED_VALIDATIONS}
     //
     // Business logic steps (from document):
     // {EXTRACTED_PROCESS_STEPS}
     //
     // Expected outcomes:
     // {EXTRACTED_OUTCOMES}

     throw new Error('Not Implemented: {feature-name}');
   }
   ```

   **Enhanced .ui.tsx generation**:
   - Include UI requirements from document
   - Add placeholder for mentioned UI elements
   - Reference UX specifications

   ```typescript
   import type { {FEATURE_NAME}Input, {FEATURE_NAME}Output } from './{feature}.spec';

   /**
    * {FEATURE_NAME} UI Component
    *
    * UI Requirements from {DOCUMENT_PATH}:
    * {EXTRACTED_UI_REQUIREMENTS}
    */
   interface {FEATURE_NAME}Props extends {FEATURE_NAME}Input {
     onAction?: (result: {FEATURE_NAME}Output) => void;
     onError?: (error: Error) => void;
     isLoading?: boolean;
   }

   export function {FEATURE_NAME}UI(props: {FEATURE_NAME}Props) {
     const { onAction, onError, isLoading, ...inputData } = props;

     // TODO: Implement UI elements
     //
     // Required UI components (from document):
     // {EXTRACTED_UI_ELEMENTS}
     //
     // User interactions:
     // {EXTRACTED_INTERACTIONS}

     return (
       <div className="{feature-name}">
         <h3>{FEATURE_NAME}</h3>
         {/* TODO: Implement based on UI requirements */}
         <p>Required elements: {EXTRACTED_UI_ELEMENTS}</p>
       </div>
     );
   }
   ```

   **Standard .page.tsx**:
   - Use the same template as `sdd.init-interactive.md`

5. **Generate Enhanced sdd-map.json**:

   Include document analysis metadata:

   ```json
   {
     "version": "1.0.0",
     "created": "YYYY-MM-DD",
     "projectName": "{SERVICE_NAME}",
     "architecture": "SDD",
     "source": {
       "type": "document",
       "path": "{DOCUMENT_PATH}",
       "analyzedAt": "YYYY-MM-DD HH:MM:SS"
     },
     "structure": {
       "src": {
         "{domain}": {
           "{feature1}": {
             "spec": "src/{domain}/{feature1}/{feature1}.spec.ts",
             "logic": "src/{domain}/{feature1}/{feature1}.logic.ts",
             "ui": "src/{domain}/{feature1}/{feature1}.ui.tsx",
             "page": "src/{domain}/{feature1}/{feature1}.page.tsx",
             "source": {
               "section": "{DOCUMENT_SECTION}",
               "requirements": [
                 "{EXTRACTED_REQUIREMENT_1}",
                 "{EXTRACTED_REQUIREMENT_2}"
               ]
             }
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
         },
         "requirements": {
           "input": "{SUMMARIZED_INPUT_REQS}",
           "output": "{SUMMARIZED_OUTPUT_REQS}",
           "businessRules": ["{RULE_1}", "{RULE_2}"],
           "uiElements": ["{ELEMENT_1}", "{ELEMENT_2}"]
         }
       }
     ],
     "analysis": {
       "domainsIdentified": 2,
       "featuresExtracted": 8,
       "entitiesFound": ["User", "Product", "Order"],
       "confidence": "high|medium|low"
     }
   }
   ```

6. **Update .cursorrules**:

   Same as `sdd.init-interactive.md`, append SDD rules.

7. **Create README.sdd.md**:

   Enhanced version with document traceability:

   ```markdown
   # SDD (Spec-Driven Development) Guide

   Generated from: `{DOCUMENT_PATH}`
   Generated at: {TIMESTAMP}

   ## Document Analysis Summary

   - **Domains Identified**: {count}
   - **Features Extracted**: {count}
   - **Entities Found**: {list}

   ## Project Structure

   [Same as sdd.init-interactive.md]

   ## Feature-to-Requirement Mapping

   | Feature | Source Section | Key Requirements |
   |---------|---------------|------------------|
   | {feature1} | {section} | {brief summary} |
   | {feature2} | {section} | {brief summary} |

   ## Next Steps

   1. Review generated features in `sdd-map.json`
   2. Verify that extracted requirements match your document
   3. Start implementing by filling in the TODO sections
   4. Run `/sdd.analyze` to check compliance

   ## Traceability

   Each generated file includes comments linking back to the original requirements document for full traceability.
   ```

8. **Final Report**:

   ```
   ✅ SDD Initialization from Document Complete!

   Source Document: {DOCUMENT_PATH}
   Analysis Confidence: {high/medium/low}

   Extracted:
   - Domains: {count}
   - Features: {count}
   - Entities: {count}

   Generated Files:
   - {count × 4} feature files (.spec.ts, .logic.ts, .ui.tsx, .page.tsx)
   - sdd-map.json (with requirement traceability)
   - .cursorrules (updated with SDD rules)
   - README.sdd.md (with document mapping)

   Next Steps:
   1. Review sdd-map.json for requirement mapping
   2. Verify extracted features match your intentions
   3. Fill in TODO sections with actual implementations
   4. Run `/sdd.generate [feature]` to add features not in document
   5. Run `/sdd.analyze` to validate SDD compliance

   📄 All files include traceability comments linking to original requirements!
   ```

## Document Analysis Guidelines

### What to Extract

1. **Feature Indicators**:
   - Action verbs: "Create", "Update", "Delete", "Process", "Calculate"
   - User stories: "As a user, I want to..."
   - Functional requirements: "The system shall..."

2. **Input/Output Indicators**:
   - "Accepts", "Requires", "Takes as input"
   - "Returns", "Produces", "Outputs", "Results in"
   - Form fields, parameters, data structures

3. **Business Rule Indicators**:
   - "Must", "Should", "Cannot", "Only if"
   - Validation rules, constraints, conditions
   - "Valid when", "Required field", "Maximum length"

4. **UI Element Indicators**:
   - "Button", "Form", "Table", "List", "Dialog"
   - "Display", "Show", "Present", "Render"
   - User interactions, workflows

### Confidence Levels

- **High**: Clear requirements with specific inputs/outputs/rules
- **Medium**: General requirements, some details need inference
- **Low**: Vague requirements, significant assumptions made

### Handling Ambiguity

1. **Make reasonable assumptions** based on common patterns
2. **Document assumptions** in TODO comments
3. **Flag unclear areas** with `// ASSUMPTION: ...` comments
4. **Suggest clarifications** in the final report

## Error Handling

If document parsing fails:
1. Report specific parsing issues
2. Show what was successfully extracted
3. Ask user if they want to:
   - Fix document and retry
   - Switch to interactive mode (`/sdd.init-interactive`)
   - Manually specify structure

## Validation

After generation:
1. Verify all extracted features have 4 files
2. Check that requirements comments are accurate
3. Validate sdd-map.json links to document sections
4. Ensure no business logic in UI files
5. Confirm no UI imports in logic files
6. Verify traceability comments are present

## Notes

- This command works best with well-structured documents
- Markdown documents with clear sections work best
- User stories and functional requirements are easiest to parse
- Unstructured prose may require more manual review
- Generated code includes extensive TODOs and comments for clarity
