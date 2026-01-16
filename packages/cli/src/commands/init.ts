import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import prompts from 'prompts';
import ora from 'ora';
import { execSync } from 'child_process';

export async function initCommand(options: any) {
  const spinner = ora('Initializing C4 CLI configuration...').start();
  
  try {
    const configPath = path.join(process.cwd(), 'c4.json');
    
    // Check if config already exists
    if (await fs.pathExists(configPath) && !options.yes) {
      spinner.stop();
      
      const { overwrite } = await prompts({
        type: 'confirm',
        name: 'overwrite',
        message: 'Configuration file already exists. Overwrite?',
        initial: false
      });
      
      if (!overwrite) {
        console.log(chalk.yellow('Configuration unchanged.'));
        return;
      }
      
      spinner.start('Updating configuration...');
    }
    
    let config = {
      "$schema": "https://ui.shadcn.com/schema.json",
      "style": "new-york",
      "rsc": true,
      "tsx": true,
      "tailwind": {
        "config": "tailwind.config.js",
        "css": "app/globals.css",
        "baseColor": "slate",
        "cssVariables": true,
        "prefix": ""
      },
      "aliases": {
        "components": "@/c4-variants",
        "variants": "@/c4-variants",
        "utils": "@/lib/utils",
        "ui": "@/components/ui",
        "lib": "@/lib"
      }
    };
    
    if (!options.yes) {
      spinner.stop();
      
      const responses = await prompts([
        {
          type: 'select',
          name: 'style',
          message: 'Which style would you like to use?',
          choices: [
            { title: 'New York', value: 'new-york' },
            { title: 'Default', value: 'default' }
          ],
          initial: 0
        },
        {
          type: 'select',
          name: 'baseColor',
          message: 'Which base color would you like to use?',
          choices: [
            { title: 'Slate', value: 'slate' },
            { title: 'Gray', value: 'gray' },
            { title: 'Zinc', value: 'zinc' },
            { title: 'Neutral', value: 'neutral' },
            { title: 'Stone', value: 'stone' }
          ],
          initial: 0
        },
        {
          type: 'confirm',
          name: 'cssVariables',
          message: 'Would you like to use CSS variables for colors?',
          initial: true
        },
        {
          type: 'text',
          name: 'variants',
          message: 'Configure the import alias for C4 component variants?',
          initial: '@/c4-variants'
        },
        {
          type: 'text',
          name: 'utils',
          message: 'Configure the import alias for utils?',
          initial: '@/lib/utils'
        }
      ]);
      
      config = {
        ...config,
        style: responses.style,
        tailwind: {
          ...config.tailwind,
          baseColor: responses.baseColor,
          cssVariables: responses.cssVariables
        },
        aliases: {
          ...config.aliases,
          components: responses.variants || '@/c4-variants',
          variants: responses.variants || '@/c4-variants', 
          utils: responses.utils
        }
      };
      
      spinner.start('Writing configuration...');
    }
    
    await fs.writeJson(configPath, config, { spaces: 2 });
    
    spinner.succeed('Configuration created successfully!');
    
    console.log('\n' + chalk.bold('Next steps:'));
    console.log(chalk.dim('1. Install the component registry:'));
    console.log(chalk.cyan('   npm install @c4/component-variants'));
    console.log(chalk.dim('2. Install the core design system:'));
    console.log(chalk.cyan('   npm install @c4/reactui'));
    console.log(chalk.dim('3. Start adding component variants:'));
    console.log(chalk.cyan('   c4 add alert-with-avatar'));
    console.log(chalk.dim('4. View all available components:'));
    console.log(chalk.cyan('   c4 list'));
    
    // Optionally auto-install component-variants
    if (!options.yes) {
      const { autoInstall } = await prompts({
        type: 'confirm',
        name: 'autoInstall',
        message: 'Install @c4/component-variants now?',
        initial: true
      });
      
      if (autoInstall) {
        const installSpinner = ora('Installing @c4/component-variants...').start();
        try {
          execSync('npm install @c4/component-variants', { stdio: 'pipe' });
          installSpinner.succeed('Component registry installed!');
          console.log(chalk.green('✅ Ready to use: c4 list, c4 add [component-name]'));
        } catch (error) {
          installSpinner.fail('Installation failed');
          console.log(chalk.red('Please install manually: npm install @c4/component-variants'));
        }
      }
    }
    
  } catch (error) {
    spinner.fail('Configuration failed');
    console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
  }
}