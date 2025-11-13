import fs from 'fs-extra';
import path from 'path';
import chalk from 'chalk';
import prompts from 'prompts';
import ora from 'ora';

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
        "components": "@/components",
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
          name: 'components',
          message: 'Configure the import alias for components?',
          initial: '@/components'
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
          components: responses.components,
          utils: responses.utils
        }
      };
      
      spinner.start('Writing configuration...');
    }
    
    await fs.writeJson(configPath, config, { spaces: 2 });
    
    spinner.succeed('Configuration created successfully!');
    
    console.log('\n' + chalk.bold('Next steps:'));
    console.log(chalk.dim('1. Install the core design system:'));
    console.log(chalk.cyan('   npm install @c4/reactui'));
    console.log(chalk.dim('2. Start adding component variants:'));
    console.log(chalk.cyan('   npx @c4/cli add alert-with-avatar'));
    console.log(chalk.dim('3. View all available components:'));
    console.log(chalk.cyan('   npx @c4/cli list'));
    
  } catch (error) {
    spinner.fail('Configuration failed');
    console.error(chalk.red(error instanceof Error ? error.message : 'Unknown error'));
  }
}