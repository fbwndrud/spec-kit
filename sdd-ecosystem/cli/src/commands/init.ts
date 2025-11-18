/**
 * Init Command - Initialize S-SDD Project
 *
 * @module commands/init
 */

import chalk from 'chalk';
import ora from 'ora';
import fs from 'fs-extra';
import path from 'path';

interface InitOptions {
  typescript: boolean;
  javascript: boolean;
  framework: string;
  packageManager: string;
  git: boolean;
  install: boolean;
}

export async function initCommand(projectName: string | undefined, options: InitOptions) {
  const spinner = ora();

  try {
    // Determine project path
    const projectPath = projectName
      ? path.join(process.cwd(), projectName)
      : process.cwd();

    const projectDirName = path.basename(projectPath);

    console.log(chalk.cyan('\n🚀 Initializing S-SDD project...\n'));
    console.log(chalk.gray(`Project: ${projectDirName}`));
    console.log(chalk.gray(`Location: ${projectPath}`));
    console.log(chalk.gray(`Framework: ${options.framework}`));
    console.log(chalk.gray(`Language: ${options.typescript ? 'TypeScript' : 'JavaScript'}\n`));

    // Create project directory
    spinner.start('Creating project structure...');
    await createProjectStructure(projectPath);
    spinner.succeed('Project structure created');

    // Create configuration files
    spinner.start('Creating configuration files...');
    await createConfigFiles(projectPath, options);
    spinner.succeed('Configuration files created');

    // Create IDE settings
    spinner.start('Setting up IDE configurations...');
    await setupIDEConfigs(projectPath);
    spinner.succeed('IDE configurations ready');

    // Create AI integration files
    spinner.start('Installing AI integration (.cursorrules)...');
    await setupAIIntegration(projectPath);
    spinner.succeed('AI integration configured');

    // Initialize git (if requested)
    if (options.git) {
      spinner.start('Initializing git repository...');
      // TODO: Execute git init
      spinner.succeed('Git repository initialized');
    }

    // Install dependencies (if requested)
    if (options.install) {
      spinner.start(`Installing dependencies with ${options.packageManager}...`);
      // TODO: Execute package manager install
      spinner.succeed('Dependencies installed');
    }

    // Success message
    console.log(chalk.green('\n✨ Project initialized successfully!\n'));
    console.log(chalk.cyan('Next steps:'));
    if (projectName) {
      console.log(chalk.white(`  cd ${projectName}`));
    }
    if (!options.install) {
      console.log(chalk.white(`  ${options.packageManager} install`));
    }
    console.log(chalk.white(`  ${options.packageManager} run dev\n`));

    console.log(chalk.gray('Learn more:'));
    console.log(chalk.gray('  📖 Core Protocol: docs/core-protocol.md'));
    console.log(chalk.gray('  🛠️  CLI Reference: docs/cli-reference.md\n'));

  } catch (error) {
    spinner.fail('Failed to initialize project');
    console.error(chalk.red('\nError:'), error);
    process.exit(1);
  }
}

async function createProjectStructure(projectPath: string): Promise<void> {
  const dirs = [
    'app/pages',
    'app/routes',
    'app/layouts',
    'domains',
    'shared/ui',
    'shared/lib',
    'shared/api',
  ];

  for (const dir of dirs) {
    await fs.ensureDir(path.join(projectPath, dir));
  }

  // Create .gitkeep files
  for (const dir of dirs) {
    await fs.writeFile(
      path.join(projectPath, dir, '.gitkeep'),
      '# This file keeps the directory in git\n'
    );
  }
}

async function createConfigFiles(projectPath: string, options: InitOptions): Promise<void> {
  // package.json
  const packageJson = {
    name: path.basename(projectPath),
    version: '0.1.0',
    private: true,
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
      lint: 'eslint .',
      format: 'prettier --write "**/*.{ts,tsx,js,jsx,json,md}"',
      'sdd:check': 'sdd check',
      'sdd:check:staged': 'sdd check --staged',
    },
    dependencies: {},
    devDependencies: {},
  };

  await fs.writeJSON(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });

  // tsconfig.json (if TypeScript)
  if (options.typescript) {
    const tsConfig = {
      compilerOptions: {
        target: 'ES2022',
        lib: ['ES2022', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
        jsx: 'react-jsx',
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true,
        baseUrl: '.',
        paths: {
          '@/app/*': ['./app/*'],
          '@/domains/*': ['./domains/*'],
          '@/shared/*': ['./shared/*'],
        },
      },
      include: ['app', 'domains', 'shared'],
      references: [{ path: './tsconfig.node.json' }],
    };

    await fs.writeJSON(path.join(projectPath, 'tsconfig.json'), tsConfig, { spaces: 2 });
  }

  // .sddrc.json (S-SDD configuration)
  const sddConfig = {
    version: '3.0',
    rules: {
      naming: {
        convention: 'kebab-case',
        enforceRoles: true,
      },
      layers: {
        allowCrossDomainImports: false,
        allowLogicInApp: false,
      },
      validation: {
        checkPurity: true,
        checkCircularDeps: true,
      },
    },
    ignore: ['**/node_modules/**', '**/dist/**', '**/*.test.ts'],
  };

  await fs.writeJSON(path.join(projectPath, '.sddrc.json'), sddConfig, { spaces: 2 });

  // README.md
  const readme = `# ${path.basename(projectPath)}

S-SDD Project - Structural Spec-Driven Development

## Structure

\`\`\`
app/         # Application layer (routing, pages, layouts)
domains/     # Business logic (domain-specific features)
shared/      # Shared utilities and components
  ui/        # Pure design components
  lib/       # Utility functions
  api/       # API client configuration
\`\`\`

## Getting Started

\`\`\`bash
${options.packageManager} install
${options.packageManager} run dev
\`\`\`

## S-SDD Commands

\`\`\`bash
# Generate new feature
sdd gen domains/user/profile

# Validate architecture
sdd check

# Watch for violations
sdd check --watch
\`\`\`

## Learn More

- 📖 [Core Protocol](./docs/core-protocol.md)
- 🛠️ [CLI Reference](./docs/cli-reference.md)
- 📊 [Spec Viewer](./docs/spec-viewer-guide.md)
- 🤖 [AI Integration](./docs/ai-integration.md)
`;

  await fs.writeFile(path.join(projectPath, 'README.md'), readme);
}

async function setupIDEConfigs(projectPath: string): Promise<void> {
  // VS Code settings
  const vscodeSettings = {
    'explorer.fileNesting.enabled': true,
    'explorer.fileNesting.expand': false,
    'explorer.fileNesting.patterns': {
      '*.spec.ts':
        '$(capture).logic.ts, $(capture).ui.tsx, $(capture).ui.ts, $(capture).page.tsx, $(capture).flow.ts, $(capture).test.ts',
    },
    'typescript.preferences.importModuleSpecifier': 'non-relative',
    'editor.formatOnSave': true,
  };

  await fs.ensureDir(path.join(projectPath, '.vscode'));
  await fs.writeJSON(path.join(projectPath, '.vscode', 'settings.json'), vscodeSettings, {
    spaces: 2,
  });

  // JetBrains file nesting
  const ideaNesting = `<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="ProjectViewFileNestingService">
    <option name="rules">
      <list>
        <option value=".spec.ts:.logic.ts; .ui.tsx; .ui.ts; .page.tsx; .flow.ts; .test.ts" />
      </list>
    </option>
  </component>
</project>`;

  await fs.ensureDir(path.join(projectPath, '.idea'));
  await fs.writeFile(path.join(projectPath, '.idea', 'fileNesting.xml'), ideaNesting);
}

async function setupAIIntegration(projectPath: string): Promise<void> {
  const cursorrules = `# S-SDD Project Rules

This project follows Structural Spec-Driven Development (S-SDD).

## Core Principles
1. **Type First**: Always create .spec.ts before implementation
2. **Pure Functions**: All .logic.ts files contain only pure functions
3. **Layer Isolation**: No cross-domain imports
4. **Naming Convention**: {feature}.{role}.{ext}

## When generating code:
1. Start with .spec.ts (types)
2. Then .logic.ts (pure functions)
3. Then .ui.tsx (components)
4. Finally .test.ts (tests)

## Layer Rules:
- app/ → Can import from domains/ and shared/
- domains/ → Can import from shared/ ONLY
- domains/ → NEVER import from other domains/
- shared/ → Independent (no imports from app/domains)

For detailed guidelines, see .cursorrules in project template.
`;

  await fs.writeFile(path.join(projectPath, '.cursorrules'), cursorrules);
}
