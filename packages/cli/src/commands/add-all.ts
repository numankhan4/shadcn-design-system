import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';
import prompts from 'prompts';
import { fetchRegistry } from '../utils/registry.js';
import { getConfig, ensureConfig, resolveAlias } from '../utils/config.js';
import { transformImports } from '../utils/transform.js';

export async function addAllCommand(options: any) {
  const spinner = ora('Initializing...').start();
  
  try {
    // Ensure config exists
    await ensureConfig();
    const config = await getConfig();
    
    spinner.text = 'Fetching component registry...';
    const registry = await fetchRegistry();
    
    const componentNames = Object.keys(registry.components);
    
    if (componentNames.length === 0) {
      spinner.fail('No components found in registry');
      return;
    }
    
    // Stop spinner before showing interactive prompts
    spinner.stop();
    
    console.log(chalk.blue(`\nFound ${componentNames.length} components:`));
    componentNames.forEach(name => console.log(chalk.dim(`  • ${name}`)));
    
    if (!options.yes) {
      const { confirmInstall } = await prompts({
        type: 'confirm',
        name: 'confirmInstall',
        message: `Install all ${componentNames.length} components?`,
        initial: true
      });
      
      if (!confirmInstall) {
        console.log(chalk.dim('Installation cancelled'));
        return;
      }
    }
    
    // Restart spinner for the installation process
    spinner.start('Checking dependencies...');
    
    // Check if @c4/reactui is installed
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    if (!await fs.pathExists(packageJsonPath)) {
      spinner.fail('No package.json found. Please run this command in a project directory.');
      return;
    }
    
    const packageJson = await fs.readJson(packageJsonPath);
    const hasReactUI = packageJson.dependencies?.['@c4/reactui'] || 
                      packageJson.devDependencies?.['@c4/reactui'];
    
    if (!hasReactUI) {
      spinner.warn('Warning: @c4/reactui not found in dependencies');
      
      if (!options.yes) {
        const { installCore } = await prompts({
          type: 'confirm',
          name: 'installCore',
          message: 'Would you like to install @c4/reactui first?',
          initial: true
        });
        
        if (installCore) {
          console.log(chalk.yellow('Please run: npm install @c4/reactui'));
          return;
        }
      }
    }
    
    // Determine target directory - resolve alias to actual path
    const targetDir = await resolveAlias(config.aliases.variants);
    await fs.ensureDir(targetDir);
    
    const results: {
      installed: string[];
      skipped: string[];
      failed: string[];
    } = {
      installed: [],
      skipped: [],
      failed: []
    };
    
    // Overwrite all flag for this run
    let overwriteAll = false;
    // Install all components
    for (const componentName of componentNames) {
      const component = registry.components[componentName];
      try {
        spinner.text = `Installing ${componentName}...`;
        for (const file of component.files) {
          const targetPath = path.join(targetDir, file.name);
          // Check if file exists
          if (await fs.pathExists(targetPath) && !options.overwrite && !overwriteAll) {
            if (!options.yes) {
              // Stop spinner before showing interactive prompt
              spinner.stop();
              
              const { action } = await prompts({
                type: 'select',
                name: 'action',
                message: `File ${file.name} already exists. What do you want to do?`,
                choices: [
                  { title: 'Overwrite this file', value: 'overwrite' },
                  { title: 'Overwrite all files', value: 'overwriteAll' },
                  { title: 'Skip this file', value: 'skip' }
                ],
                initial: 2
              });
              
              // Restart spinner
              spinner.start(`Installing ${componentName}...`);
              
              if (action === 'overwriteAll') {
                overwriteAll = true;
              } else if (action === 'skip') {
                results.skipped.push(componentName);
                continue;
              } else if (action !== 'overwrite') {
                results.skipped.push(componentName);
                continue;
              }
            } else {
              results.skipped.push(componentName);
              continue;
            }
          }
          if (options.dryRun) {
            console.log(chalk.blue(`Would create: ${targetPath}`));
            continue;
          }
          // Transform imports based on config
          const transformedContent = transformImports(file.content, config);
          await fs.writeFile(targetPath, transformedContent);
        }
        if (!options.dryRun && !results.skipped.includes(componentName)) {
          results.installed.push(componentName);
        }
      } catch (error) {
        console.error(chalk.red(`Failed to install ${componentName}: ${error instanceof Error ? error.message : 'Unknown error'}`));
        results.failed.push(componentName);
      }
    }
    
    if (options.dryRun) {
      spinner.succeed('Dry run completed');
      return;
    }
    
    // Show results summary
    console.log('\n' + chalk.bold('Installation Summary:'));
    
    if (results.installed.length > 0) {
      console.log(chalk.green(`✓ Installed (${results.installed.length}):`));
      results.installed.forEach(name => console.log(chalk.green(`  • ${name}`)));
    }
    
    if (results.skipped.length > 0) {
      console.log(chalk.yellow(`⚠ Skipped (${results.skipped.length}):`));
      results.skipped.forEach(name => console.log(chalk.yellow(`  • ${name}`)));
    }
    
    if (results.failed.length > 0) {
      console.log(chalk.red(`✗ Failed (${results.failed.length}):`));
      results.failed.forEach(name => console.log(chalk.red(`  • ${name}`)));
    }
    
    if (results.installed.length > 0) {
      spinner.succeed(`Successfully installed ${results.installed.length} components`);
      
      console.log('\n' + chalk.bold('Usage:'));
      console.log(chalk.dim('Import components in your files:'));
      results.installed.forEach(name => {
        const component = registry.components[name];
        const exportName = getComponentExportName(name);
        const fileName = component.files[0].name.replace('.tsx', '');
        const variantsPath = config.aliases.variants.replace('@/', '');
        console.log(chalk.cyan(`import { ${exportName} } from '@/${variantsPath}/${fileName}';`));
      });
    } else {
      spinner.info('No new components were installed');
    }
    
  } catch (error) {
    spinner.fail('Installation failed');
    console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
    
    if (process.env.DEBUG) {
      console.error(error);
    }
  }
}

function getComponentExportName(componentName: string): string {
  return componentName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}