import chalk from 'chalk';
import { fetchRegistry } from '../utils/registry.js';

export async function searchCommand(query: string) {
  try {
    console.log(chalk.bold(`🔍 Searching for "${query}"...\n`));
    
    const registry = await fetchRegistry();
    const components = Object.values(registry.components);
    
    // Search in name and description
    const results = components.filter((component: any) => 
      component.name.toLowerCase().includes(query.toLowerCase()) ||
      component.description?.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length === 0) {
      console.log(chalk.yellow('No components found matching your search.'));
      console.log(chalk.dim('\nTry searching for: alert, button, card, etc.'));
      return;
    }
    
    console.log(chalk.green(`Found ${results.length} component(s):\n`));
    
    results.forEach((component: any) => {
      console.log(
        `${chalk.green('●')} ${chalk.bold(component.name)}\n` +
        `  ${chalk.dim(component.description || 'No description')}\n` +
        `  ${chalk.cyan(`npx @c4/cli add ${component.name}`)}\n`
      );
    });
    
  } catch (error) {
    console.error(chalk.red('Error searching components:'), error instanceof Error ? error.message : 'Unknown error');
  }
}