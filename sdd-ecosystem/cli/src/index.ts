#!/usr/bin/env node

/**
 * S-SDD CLI - Main Entry Point
 *
 * @module @sdd/cli
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { genCommand } from './commands/gen';
import { checkCommand } from './commands/check';
import { syncCommand } from './commands/sync';
import { initCommand } from './commands/init';

const program = new Command();

program
  .name('sdd')
  .description('S-SDD CLI - Structural Spec-Driven Development Tool')
  .version('0.1.0');

// ASCII Art Banner
const banner = `
${chalk.cyan('╔═══════════════════════════════════════════╗')}
${chalk.cyan('║')}     ${chalk.bold.white('S-SDD Ecosystem v3.0')}          ${chalk.cyan('║')}
${chalk.cyan('║')}  ${chalk.gray('Structural Spec-Driven Development')} ${chalk.cyan('║')}
${chalk.cyan('╚═══════════════════════════════════════════╝')}
`;

console.log(banner);

// Commands
program
  .command('init')
  .description('Initialize a new S-SDD project')
  .argument('[project-name]', 'Project name (optional, defaults to current directory)')
  .option('--typescript', 'Use TypeScript (default)', true)
  .option('--javascript', 'Use JavaScript')
  .option('--framework <name>', 'Framework: react, vue, svelte, solid, vanilla', 'react')
  .option('--package-manager <pm>', 'Package manager: npm, yarn, pnpm, bun', 'npm')
  .option('--no-git', 'Skip git repository initialization')
  .option('--no-install', 'Skip dependency installation')
  .action(initCommand);

program
  .command('gen')
  .description('Generate feature scaffolding')
  .argument('<path>', 'Feature path (e.g., domains/user/profile)')
  .option('--spec', 'Generate only .spec.ts file')
  .option('--logic', 'Generate only .logic.ts file')
  .option('--ui', 'Generate only .ui.tsx file')
  .option('--page', 'Generate only .page.tsx file')
  .option('--full', 'Generate all files (default)', true)
  .option('--test', 'Include test file')
  .option('--storybook', 'Include Storybook story')
  .option('--template <name>', 'Use custom template')
  .action(genCommand);

program
  .command('check')
  .description('Validate architecture and lint')
  .option('--fix', 'Automatically fix violations when possible')
  .option('--staged', 'Check only staged files (for pre-commit hooks)')
  .option('--watch', 'Watch mode for continuous validation')
  .option('--report <format>', 'Generate report: json, html, markdown')
  .option('--severity <level>', 'Minimum severity: error, warning, info', 'error')
  .action(checkCommand);

program
  .command('sync')
  .description('Interactive migration tool')
  .argument('<tree-file>', 'Path to tree specification file (YAML or JSON)')
  .option('--interactive', 'Interactive mode with confirmation (default)', true)
  .option('--auto', 'Automatic mode (no confirmation)')
  .option('--dry-run', 'Show changes without applying')
  .option('--preserve-git-history', 'Use git mv for renames')
  .action(syncCommand);

program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
