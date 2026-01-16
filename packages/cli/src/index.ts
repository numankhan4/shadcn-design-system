#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { addCommand } from './commands/add.js';
import { addAllCommand } from './commands/add-all.js';
import { listCommand } from './commands/list.js';
import { searchCommand } from './commands/search.js';
import { initCommand } from './commands/init.js';

const program = new Command();

program
  .name('c4')
  .description('CLI for C4 Design System component variants')
  .version('0.1.4');

// Add command
program
  .command('add')
  .description('Add a component variant to your project')
  .argument('<component>', 'Component variant name to add')
  .option('-y, --yes', 'Skip confirmation prompts')
  .option('-o, --overwrite', 'Overwrite existing files')
  .option('--dry-run', 'Show what would be done without making changes')
  .action(addCommand);

// Add all command
program
  .command('add-all')
  .description('Add all available component variants to your project')
  .option('-y, --yes', 'Skip confirmation prompts')
  .option('-o, --overwrite', 'Overwrite existing files')
  .option('--dry-run', 'Show what would be done without making changes')
  .action(addAllCommand);

// List command
program
  .command('list')
  .description('List all available component variants')
  .option('-c, --category <category>', 'Filter by component category')
  .action(listCommand);

// Search command
program
  .command('search')
  .description('Search for component variants')
  .argument('<query>', 'Search query')
  .action(searchCommand);

// Init command
program
  .command('init')
  .description('Initialize C4 CLI configuration')
  .option('-y, --yes', 'Use default configuration')
  .action(initCommand);

// Global error handler
program.exitOverride();

try {
  program.parse();
} catch (err) {
  console.error(chalk.red('Error:'), err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
}