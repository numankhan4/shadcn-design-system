import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';
import prompts from 'prompts';
import { fetchRegistry } from '../utils/registry.js';
import { getConfig, ensureConfig, resolveAlias } from '../utils/config.js';
import { transformImports } from '../utils/transform.js';

export async function addCommand(componentName: string, options: any) {
  const spinner = ora('Initializing...').start();
  
  try {
    // Ensure config exists
    await ensureConfig();
    const config = await getConfig();
    
    spinner.text = 'Fetching component registry...';
    const registry = await fetchRegistry();
    
    // Find component in registry
    const component = registry.components[componentName];
    if (!component) {
      spinner.fail(`Component "${componentName}" not found`);
      
      // Suggest similar components
      const similar = Object.keys(registry.components)
        .filter(name => name.includes(componentName) || componentName.includes(name))
        .slice(0, 3);
      
      if (similar.length > 0) {
        console.log(chalk.yellow('Did you mean one of these?'));
        similar.forEach(name => console.log(chalk.cyan(`  ${name}`)));
      }
      
      return;
    }
    
    spinner.text = 'Checking dependencies...';
    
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
          // Here you could add logic to install @c4/reactui
          console.log(chalk.yellow('Please run: npm install @c4/reactui'));
          return;
        }
      }
    }
    
    spinner.text = 'Installing component...';
    
    // Determine target directory - always use variants alias
    const baseTargetDir = await resolveAlias(config.aliases.variants);
    await fs.ensureDir(baseTargetDir);
    
    // Determine if component should be in a subdirectory
    // Multi-file components (more than 1 file) get their own directory
    const isMultiFile = component.files.length > 1;
    const targetDir = isMultiFile 
      ? path.join(baseTargetDir, componentName)
      : baseTargetDir;
    
    if (isMultiFile) {
      await fs.ensureDir(targetDir);
    }
    
    // Install component files
    for (const file of component.files) {
      const targetPath = path.join(targetDir, file.name);
      
      // Check if file exists
      if (await fs.pathExists(targetPath) && !options.overwrite) {
        if (!options.yes) {
          const { overwrite } = await prompts({
            type: 'confirm',
            name: 'overwrite',
            message: `File ${file.name} already exists. Overwrite?`,
            initial: false
          });
          
          if (!overwrite) {
            continue;
          }
        } else {
          continue; // Skip if exists and not overwriting
        }
      }
      
      if (options.dryRun) {
        console.log(chalk.blue(`Would create: ${targetPath}`));
        continue;
      }
      
      // Transform imports based on config
      const transformedContent = transformImports(file.content, config);
      
      await fs.writeFile(targetPath, transformedContent);
      spinner.text = `Installing ${file.name}...`;
    }
    
    if (options.dryRun) {
      spinner.succeed('Dry run completed');
      return;
    }
    
    spinner.succeed(`Successfully installed ${chalk.green(componentName)}`);
    
    // Show usage instructions
    console.log('\n' + chalk.bold('Usage:'));
    console.log(chalk.dim('Import the component in your file:'));
    const variantsPath = config.aliases.variants.replace('@/', '');
    const importPath = isMultiFile 
      ? `@/${variantsPath}/${componentName}`
      : `@/${variantsPath}/${component.files[0].name.replace('.tsx', '')}`;
    console.log(chalk.cyan(`import { ${getComponentExportName(componentName)} } from '${importPath}';`));
    
    if (component.meta?.usage) {
      console.log('\n' + chalk.bold('Example:'));
      console.log(chalk.dim(component.meta.usage));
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