import chalk from 'chalk';
import { fetchRegistry } from '../utils/registry.js';

export async function listCommand(options: any) {
  try {
    console.log(chalk.bold('📦 Available C4 Component Variants\n'));
    
    const registry = await fetchRegistry();
    const components = Object.values(registry.components);
    
    // Group by category
    const grouped: Record<string, any[]> = components.reduce((acc: Record<string, any[]>, component: any) => {
      const category = component.name.split('-')[0];
      if (!acc[category]) acc[category] = [];
      acc[category].push(component);
      return acc;
    }, {});
    
    // Filter by category if specified
    const categoriesToShow = options.category 
      ? [options.category] 
      : Object.keys(grouped).sort();
    
    for (const category of categoriesToShow) {
      if (!grouped[category]) {
        console.log(chalk.red(`Category "${category}" not found`));
        continue;
      }
      
      console.log(chalk.yellow.bold(`${category.toUpperCase()}:`));
      
      grouped[category].forEach((component: any) => {
        console.log(
          `  ${chalk.green('●')} ${chalk.bold(component.name)} - ${chalk.dim(component.description || 'No description')}`
        );
      });
      
      console.log('');
    }
    
    console.log(chalk.dim(`Total: ${components.length} variants available`));
    console.log(chalk.dim('\nInstall with: ' + chalk.cyan('npx @c4/cli add <variant-name>')));
    
  } catch (error) {
    console.error(chalk.red('Error fetching components:'), error instanceof Error ? error.message : 'Unknown error');
  }
}