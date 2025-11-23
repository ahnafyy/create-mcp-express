#!/usr/bin/env node

import { Command } from 'commander';
import { createProject } from './createProject';
import chalk from 'chalk';

const program = new Command();

program
  .name('create-mcp-express')
  .description('Scaffold a new Model Context Protocol (MCP) server with Express.js')
  .version('1.0.0')
  .argument('[project-name]', 'Name of the project')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .option('-t, --template <template>', 'Template to use (default: basic)', 'basic')
  .action(async (projectName: string | undefined, options) => {
    console.log(chalk.cyan.bold('\n🚀 Create MCP Express Server\n'));
    
    try {
      await createProject(projectName, options);
    } catch (error) {
      console.error(chalk.red('\n❌ Error creating project:'), error);
      process.exit(1);
    }
  });

program.parse();
