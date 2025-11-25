import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COMPONENTS_DIR = path.join(__dirname, '..', 'components');
const REGISTRY_FILE = path.join(__dirname, '..', 'registry.json');
const TEMPLATE_FILE = path.join(__dirname, '..', 'registry-template.json');

async function buildRegistry() {
  try {
    // Read template
    const template = await fs.readJson(TEMPLATE_FILE);
    
    // Find all component files
    const componentFiles = [];
    const categories = await fs.readdir(COMPONENTS_DIR);
    
    for (const category of categories) {
      const categoryPath = path.join(COMPONENTS_DIR, category);
      const stat = await fs.stat(categoryPath);
      
      if (stat.isDirectory()) {
        const files = await fs.readdir(categoryPath);
        const tsxFiles = files.filter(file => file.endsWith('.tsx'));
        
        for (const file of tsxFiles) {
          componentFiles.push(path.join(categoryPath, file));
        }
      }
    }
    
    console.log(`📦 Found ${componentFiles.length} component files`);
    
    // Create registry components
    for (const filePath of componentFiles) {
      const content = await fs.readFile(filePath, 'utf8');
      const fileName = path.basename(filePath, '.tsx');
      const componentName = fileName;
      
      // Extract description from component file
      const descriptionMatch = content.match(/\/\/ Usage Examples?:\s*\n\/\/ (.+)/);
      let description = `Enhanced ${componentName.replace(/-/g, ' ')} component`;
      
      if (content.includes('async')) {
        description = 'Async button with loading, success, error states';
      } else if (content.includes('pagination')) {
        description = 'Advanced pagination with customizable options';
      } else if (content.includes('password')) {
        description = 'Password input with strength meter and toggle visibility';
      } else if (content.includes('avatar')) {
        description = 'Enhanced avatar with labels, info, size/shape variants';
      } else if (content.includes('field')) {
        description = 'Form field wrapper with labels, descriptions, validation';
      } else if (content.includes('input')) {
        description = 'Enhanced input with size variants and error handling';
      } else if (content.includes('radio')) {
        description = 'Enhanced radio group with descriptions and validation';
      } else if (content.includes('select')) {
        description = 'Enhanced select with error handling and validation';
      }
      
      // Determine dependencies
      const dependencies = ['@c4/reactui'];
      if (content.includes('@c4/shad-icons')) {
        dependencies.push('@c4/shad-icons');
      }
      
      // Extract imports for importMap
      const importMatches = content.match(/import\s*\{([^}]+)\}\s*from\s*['"]([@/][^'"]+)['"]/g) || [];
      const importMap = {};
      
      for (const importMatch of importMatches) {
        const [, imports, source] = importMatch.match(/import\s*\{([^}]+)\}\s*from\s*['"]([@/][^'"]+)['"]/);
        const cleanImports = imports
          .split(',')
          .map(imp => imp.trim())
          .filter(imp => !imp.includes('React') && !imp.includes('cn'));
        
        if (cleanImports.length > 0) {
          importMap[source] = cleanImports;
        }
      }
      
      // Create component entry
      template.components[componentName] = {
        name: componentName,
        description: description,
        type: 'components:ui',
        dependencies: dependencies,
        registryDependencies: [],
        files: [
          {
            name: fileName + '.tsx',
            content: content
          }
        ],
        tailwind: {
          config: {
            theme: {
              extend: {}
            }
          }
        },
        cssVars: {},
        meta: {
          importMap: importMap
        }
      };
      
      console.log(`✅ Added ${componentName}`);
    }
    
    // Write registry
    await fs.writeJson(REGISTRY_FILE, template, { spaces: 2 });
    console.log('✅ Registry built successfully!');
    
  } catch (error) {
    console.error('❌ Error building registry:', error);
    process.exit(1);
  }
}

buildRegistry();