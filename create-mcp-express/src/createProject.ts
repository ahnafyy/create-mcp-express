import inquirer from 'inquirer';
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import chalk from 'chalk';
import ora from 'ora';
import validateNpmPackageName from 'validate-npm-package-name';

interface ProjectOptions {
  yes?: boolean;
  template?: string;
}

interface ProjectConfig {
  projectName: string;
  projectPath: string;
  description: string;
  author: string;
  installDeps: boolean;
  packageManager: 'npm' | 'yarn' | 'pnpm';
}

export async function createProject(
  initialProjectName: string | undefined,
  options: ProjectOptions
): Promise<void> {
  const config = await gatherProjectInfo(initialProjectName, options);
  
  console.log(chalk.cyan('\n📦 Creating your MCP Express project...\n'));
  
  // Create project directory
  const spinner = ora('Creating project directory...').start();
  try {
    if (fs.existsSync(config.projectPath)) {
      spinner.fail(chalk.red(`Directory ${config.projectName} already exists!`));
      process.exit(1);
    }
    fs.mkdirSync(config.projectPath, { recursive: true });
    spinner.succeed('Project directory created');
  } catch (error) {
    spinner.fail('Failed to create project directory');
    throw error;
  }

  // Copy template files
  await copyTemplateFiles(config, spinner);

  // Update package.json with user info
  await updatePackageJson(config, spinner);

  // Install dependencies
  if (config.installDeps) {
    await installDependencies(config, spinner);
  }

  // Success message
  printSuccessMessage(config);
}

async function gatherProjectInfo(
  initialProjectName: string | undefined,
  options: ProjectOptions
): Promise<ProjectConfig> {
  let projectName = initialProjectName;

  if (!projectName || options.yes) {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        default: projectName || 'my-mcp-server',
        validate: (input: string) => {
          const validation = validateNpmPackageName(input);
          if (!validation.validForNewPackages) {
            return validation.errors?.[0] || 'Invalid package name';
          }
          return true;
        },
        when: !projectName,
      },
      {
        type: 'input',
        name: 'description',
        message: 'Project description:',
        default: 'A Model Context Protocol server built with Express.js',
        when: !options.yes,
      },
      {
        type: 'input',
        name: 'author',
        message: 'Author name:',
        default: getUserGitName() || '',
        when: !options.yes,
      },
      {
        type: 'list',
        name: 'packageManager',
        message: 'Package manager:',
        choices: ['npm', 'yarn', 'pnpm'],
        default: 'npm',
        when: !options.yes,
      },
      {
        type: 'confirm',
        name: 'installDeps',
        message: 'Install dependencies now?',
        default: true,
        when: !options.yes,
      },
    ]);

    const finalProjectName = answers.projectName || projectName || 'my-mcp-server';

    return {
      projectName: finalProjectName,
      projectPath: path.resolve(process.cwd(), finalProjectName),
      description: answers.description || 'A Model Context Protocol server built with Express.js',
      author: answers.author || '',
      installDeps: options.yes ? true : answers.installDeps,
      packageManager: answers.packageManager || 'npm',
    };
  }

  // Non-interactive mode with project name provided
  const finalProjectName = projectName || 'my-mcp-server';
  return {
    projectName: finalProjectName,
    projectPath: path.resolve(process.cwd(), finalProjectName),
    description: 'A Model Context Protocol server built with Express.js',
    author: getUserGitName() || '',
    installDeps: true,
    packageManager: 'npm',
  };
}

async function copyTemplateFiles(config: ProjectConfig, spinner: ora.Ora): Promise<void> {
  spinner.start('Copying template files...');
  
  try {
    const templateDir = path.join(__dirname, '..', 'template');
    const projectDir = config.projectPath;

    // Copy all template files
    copyRecursive(templateDir, projectDir);
    
    spinner.succeed('Template files copied');
  } catch (error) {
    spinner.fail('Failed to copy template files');
    throw error;
  }
}

function copyRecursive(src: string, dest: string): void {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats && stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursive(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

async function updatePackageJson(config: ProjectConfig, spinner: ora.Ora): Promise<void> {
  spinner.start('Updating package.json...');
  
  try {
    const packageJsonPath = path.join(config.projectPath, 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));

    packageJson.name = config.projectName;
    packageJson.description = config.description;
    packageJson.author = config.author;
    packageJson.version = '1.0.0';

    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
    
    spinner.succeed('package.json updated');
  } catch (error) {
    spinner.fail('Failed to update package.json');
    throw error;
  }
}

async function installDependencies(config: ProjectConfig, spinner: ora.Ora): Promise<void> {
  spinner.start(`Installing dependencies with ${config.packageManager}...`);
  
  try {
    const commands: Record<ProjectConfig['packageManager'], string> = {
      npm: 'npm install',
      yarn: 'yarn install',
      pnpm: 'pnpm install',
    };

    execSync(commands[config.packageManager], {
      cwd: config.projectPath,
      stdio: 'ignore',
    });
    
    spinner.succeed('Dependencies installed');
  } catch (error) {
    spinner.fail('Failed to install dependencies');
    console.log(chalk.yellow('\nYou can install dependencies manually by running:'));
    console.log(chalk.cyan(`  cd ${config.projectName}`));
    console.log(chalk.cyan(`  ${config.packageManager} install\n`));
  }
}

function getUserGitName(): string | null {
  try {
    return execSync('git config user.name', { encoding: 'utf-8' }).trim();
  } catch {
    return null;
  }
}

function printSuccessMessage(config: ProjectConfig): void {
  console.log(chalk.green.bold('\n✅ Success! Your MCP Express server is ready.\n'));
  console.log('Get started with:');
  console.log(chalk.cyan(`  cd ${config.projectName}`));
  
  if (!config.installDeps) {
    console.log(chalk.cyan(`  ${config.packageManager} install`));
  }
  
  console.log(chalk.cyan(`  ${config.packageManager} run dev`));
  console.log('\nOther useful commands:');
  console.log(chalk.cyan(`  ${config.packageManager} test           `), '- Run tests');
  console.log(chalk.cyan(`  ${config.packageManager} run inspect    `), '- Start with MCP Inspector');
  console.log(chalk.cyan(`  ${config.packageManager} run build      `), '- Build for production');
  
  console.log(chalk.gray('\nHappy coding! 🎉\n'));
}
