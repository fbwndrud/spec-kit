/**
 * Gen Command - Generate Feature Scaffolding
 *
 * @module commands/gen
 */

import chalk from 'chalk';
import ora from 'ora';
import fs from 'fs-extra';
import path from 'path';

interface GenOptions {
  spec?: boolean;
  logic?: boolean;
  ui?: boolean;
  page?: boolean;
  full?: boolean;
  test?: boolean;
  storybook?: boolean;
  template?: string;
}

export async function genCommand(featurePath: string, options: GenOptions) {
  const spinner = ora();

  try {
    console.log(chalk.cyan('\n📝 Generating S-SDD feature...\n'));

    // Parse feature path
    const { layer, domain, feature } = parseFeaturePath(featurePath);

    console.log(chalk.gray(`Layer: ${layer}`));
    console.log(chalk.gray(`Domain: ${domain || 'N/A'}`));
    console.log(chalk.gray(`Feature: ${feature}\n`));

    // Determine files to generate
    const filesToGenerate = determineFilesToGenerate(options);

    // Create directory
    const targetDir = path.join(process.cwd(), featurePath);
    spinner.start('Creating directory...');
    await fs.ensureDir(targetDir);
    spinner.succeed(`Directory created: ${featurePath}`);

    // Generate files
    for (const fileType of filesToGenerate) {
      spinner.start(`Generating ${feature}.${fileType}...`);
      await generateFile(targetDir, feature, fileType, layer);
      spinner.succeed(`Generated ${feature}.${fileType}`);
    }

    // Generate index.ts (public API)
    if (filesToGenerate.length > 1) {
      spinner.start('Generating public API (index.ts)...');
      await generateIndexFile(targetDir, feature, filesToGenerate);
      spinner.succeed('Generated index.ts');
    }

    // Success message
    console.log(chalk.green('\n✨ Feature generated successfully!\n'));
    console.log(chalk.cyan('Files created:'));
    filesToGenerate.forEach((fileType) => {
      console.log(chalk.white(`  ✓ ${feature}.${fileType}`));
    });
    if (filesToGenerate.length > 1) {
      console.log(chalk.white(`  ✓ index.ts`));
    }
    console.log();

    console.log(chalk.gray('Next steps:'));
    console.log(chalk.white(`  1. Define types in ${feature}.spec.ts`));
    console.log(chalk.white(`  2. Implement logic in ${feature}.logic.ts`));
    console.log(chalk.white(`  3. Create UI in ${feature}.ui.tsx`));
    console.log(chalk.white(`  4. Write tests in ${feature}.test.ts\n`));

  } catch (error) {
    spinner.fail('Failed to generate feature');
    console.error(chalk.red('\nError:'), error);
    process.exit(1);
  }
}

function parseFeaturePath(featurePath: string): {
  layer: string;
  domain: string | null;
  feature: string;
} {
  const parts = featurePath.split('/');

  if (parts.length < 2) {
    throw new Error('Invalid feature path. Expected format: layer/domain/feature or layer/feature');
  }

  const layer = parts[0]; // app, domains, shared

  if (layer === 'domains') {
    // domains/user/profile
    return {
      layer,
      domain: parts[1],
      feature: parts[parts.length - 1],
    };
  } else {
    // app/pages/dashboard or shared/ui/button
    return {
      layer,
      domain: parts.slice(1, -1).join('/'),
      feature: parts[parts.length - 1],
    };
  }
}

function determineFilesToGenerate(options: GenOptions): string[] {
  // If specific files requested
  const files: string[] = [];

  if (options.spec) files.push('spec.ts');
  if (options.logic) files.push('logic.ts');
  if (options.ui) files.push('ui.tsx');
  if (options.page) files.push('page.tsx');

  // If no specific files or --full, generate all
  if (files.length === 0 || options.full) {
    files.push('spec.ts', 'logic.ts', 'ui.tsx');
  }

  // Add test if requested
  if (options.test) {
    files.push('test.ts');
  }

  // Add storybook if requested
  if (options.storybook) {
    files.push('stories.tsx');
  }

  return files;
}

async function generateFile(
  dir: string,
  feature: string,
  fileType: string,
  layer: string
): Promise<void> {
  const fileName = `${feature}.${fileType}`;
  const filePath = path.join(dir, fileName);

  let content = '';

  switch (fileType) {
    case 'spec.ts':
      content = generateSpecTemplate(feature, layer);
      break;
    case 'logic.ts':
      content = generateLogicTemplate(feature, layer);
      break;
    case 'ui.tsx':
      content = generateUITemplate(feature, layer);
      break;
    case 'page.tsx':
      content = generatePageTemplate(feature, layer);
      break;
    case 'test.ts':
      content = generateTestTemplate(feature, layer);
      break;
    case 'stories.tsx':
      content = generateStorybookTemplate(feature, layer);
      break;
    default:
      throw new Error(`Unknown file type: ${fileType}`);
  }

  await fs.writeFile(filePath, content);
}

function generateSpecTemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} - Type Definitions
 *
 * @module ${layer}/${feature}
 */

/**
 * TODO: Define your interfaces and types here
 *
 * Example:
 * export interface ${pascalCase} {
 *   id: string;
 *   name: string;
 * }
 */

export interface ${pascalCase}Props {
  // Define component props
}

export interface ${pascalCase}State {
  // Define state shape
}

export interface ${pascalCase}Result {
  // Define result/return types
}
`;
}

function generateLogicTemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} - Business Logic
 *
 * @module ${layer}/${feature}
 */

import type { ${pascalCase}Props, ${pascalCase}Result } from './${feature}.spec';

/**
 * TODO: Implement your pure business logic functions here
 *
 * Rules:
 * 1. All functions must be pure (no side effects)
 * 2. Use types from ${feature}.spec.ts
 * 3. Add JSDoc comments
 * 4. Make functions testable
 */

/**
 * Example function
 */
export function transform${pascalCase}(input: ${pascalCase}Props): ${pascalCase}Result {
  // Implement transformation logic
  return {
    // Your result
  };
}

/**
 * Example validation function
 */
export function validate${pascalCase}(input: ${pascalCase}Props): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Add validation logic

  return {
    isValid: errors.length === 0,
    errors,
  };
}
`;
}

function generateUITemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} - UI Components
 *
 * @module ${layer}/${feature}
 */

import type { ${pascalCase}Props } from './${feature}.spec';

/**
 * ${pascalCase} Component
 *
 * TODO: Implement your UI component
 */
export function ${pascalCase}({ ...props }: ${pascalCase}Props) {
  return (
    <div className="${feature}">
      <h2>${pascalCase}</h2>
      {/* TODO: Implement your component */}
    </div>
  );
}
`;
}

function generatePageTemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} Page - Orchestration Layer
 *
 * @module ${layer}/${feature}
 */

/**
 * ${pascalCase} Page
 *
 * TODO: Orchestrate your components and domain logic
 *
 * Remember: No business logic in this file!
 * Only component assembly and data fetching orchestration.
 */
export function ${pascalCase}Page() {
  return (
    <div className="${feature}-page">
      <h1>${pascalCase}</h1>
      {/* TODO: Compose your components */}
    </div>
  );
}
`;
}

function generateTestTemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} - Tests
 *
 * @module ${layer}/${feature}
 */

import { describe, it, expect } from 'vitest';
import { transform${pascalCase}, validate${pascalCase} } from './${feature}.logic';

describe('${pascalCase} Logic', () => {
  describe('transform${pascalCase}', () => {
    it('should transform input correctly', () => {
      // TODO: Write your tests
      expect(true).toBe(true);
    });
  });

  describe('validate${pascalCase}', () => {
    it('should validate input correctly', () => {
      // TODO: Write your tests
      expect(true).toBe(true);
    });

    it('should return errors for invalid input', () => {
      // TODO: Write your tests
      expect(true).toBe(true);
    });
  });
});
`;
}

function generateStorybookTemplate(feature: string, layer: string): string {
  const pascalCase = toPascalCase(feature);

  return `/**
 * ${pascalCase} - Storybook Stories
 *
 * @module ${layer}/${feature}
 */

import type { Meta, StoryObj } from '@storybook/react';
import { ${pascalCase} } from './${feature}.ui';

const meta: Meta<typeof ${pascalCase}> = {
  title: '${layer}/${pascalCase}',
  component: ${pascalCase},
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ${pascalCase}>;

export const Default: Story = {
  args: {
    // TODO: Add your component props
  },
};
`;
}

async function generateIndexFile(
  dir: string,
  feature: string,
  fileTypes: string[]
): Promise<void> {
  const pascalCase = toPascalCase(feature);

  let content = `/**
 * ${pascalCase} - Public API
 *
 * @module ${feature}
 */

`;

  // Export types
  if (fileTypes.includes('spec.ts')) {
    content += `// Types\n`;
    content += `export type { ${pascalCase}Props, ${pascalCase}State, ${pascalCase}Result } from './${feature}.spec';\n\n`;
  }

  // Export logic
  if (fileTypes.includes('logic.ts')) {
    content += `// Logic\n`;
    content += `export { transform${pascalCase}, validate${pascalCase} } from './${feature}.logic';\n\n`;
  }

  // Export UI
  if (fileTypes.includes('ui.tsx')) {
    content += `// UI\n`;
    content += `export { ${pascalCase} } from './${feature}.ui';\n\n`;
  }

  // Export Page
  if (fileTypes.includes('page.tsx')) {
    content += `// Page\n`;
    content += `export { ${pascalCase}Page } from './${feature}.page';\n`;
  }

  await fs.writeFile(path.join(dir, 'index.ts'), content);
}

function toPascalCase(str: string): string {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}
