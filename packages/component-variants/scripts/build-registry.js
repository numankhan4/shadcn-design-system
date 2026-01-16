import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COMPONENTS_DIR = path.join(__dirname, '..', 'components');
const REGISTRY_FILE = path.join(__dirname, '..', 'registry.json');
const TEMPLATE_FILE = path.join(__dirname, '..', 'registry-template.json');

/**
 * Detects if a directory is a multi-file component (has index.ts + multiple component files)
 */
async function isMultiFileComponent(dirPath) {
  const files = await fs.readdir(dirPath);
  const hasIndex = files.includes('index.ts') || files.includes('index.tsx');
  const componentFiles = files.filter(f => 
    (f.endsWith('.tsx') || f.endsWith('.ts')) && !f.startsWith('.')
  );
  
  // Multi-file: has index.ts AND multiple component files
  return hasIndex && componentFiles.length > 1;
}

/**
 * Extract description from component content
 */
function extractDescription(content, componentName) {
  // Try to extract from JSDoc comment
  const jsdocMatch = content.match(/\/\*\*\s*\n\s*\*\s*([^\n]+)/);
  if (jsdocMatch) {
    return jsdocMatch[1].trim();
  }
  
  // Fallback to keyword-based detection
  if (content.includes('signature') || content.includes('Signature')) {
    return 'Complete signature capture component with drawing canvas, file upload, and toolbar controls';
  } else if (content.includes('async')) {
    return 'Async button with loading, success, error states';
  } else if (content.includes('pagination')) {
    return 'Advanced pagination with customizable options';
  } else if (content.includes('password')) {
    return 'Password input with strength meter and toggle visibility';
  } else if (content.includes('avatar')) {
    return 'Enhanced avatar with labels, info, size/shape variants';
  } else if (content.includes('field')) {
    return 'Form field wrapper with labels, descriptions, validation';
  } else if (content.includes('input')) {
    return 'Enhanced input with size variants and error handling';
  } else if (content.includes('radio')) {
    return 'Enhanced radio group with descriptions and validation';
  } else if (content.includes('select')) {
    return 'Enhanced select with error handling and validation';
  } else if (content.includes('payment') || content.includes('card')) {
    return 'Payment card display with masking and status variants';
  } else if (content.includes('tour')) {
    return 'Interactive tour component for guided user experiences';
  }
  
  return `Enhanced ${componentName.replace(/-/g, ' ')} component`;
}

/**
 * Extract import map from content
 */
function extractImportMap(content) {
  const importMatches = content.match(/import\s*\{([^}]+)\}\s*from\s*['"]([@/][^'"]+)['"]/g) || [];
  const importMap = {};
  
  for (const importMatch of importMatches) {
    const match = importMatch.match(/import\s*\{([^}]+)\}\s*from\s*['"]([@/][^'"]+)['"]/);
    if (!match) continue;
    
    const [, imports, source] = match;
    const cleanImports = imports
      .split(',')
      .map(imp => imp.trim())
      .filter(imp => !imp.includes('React') && !imp.includes('cn') && !imp.startsWith('use'));
    
    if (cleanImports.length > 0) {
      if (!importMap[source]) {
        importMap[source] = [];
      }
      importMap[source].push(...cleanImports);
    }
  }
  
  // Deduplicate imports
  for (const source in importMap) {
    importMap[source] = [...new Set(importMap[source])];
  }
  
  return importMap;
}

/**
 * Merge import maps from multiple files
 */
function mergeImportMaps(...maps) {
  const merged = {};
  
  for (const map of maps) {
    for (const [source, imports] of Object.entries(map)) {
      if (!merged[source]) {
        merged[source] = [];
      }
      merged[source].push(...imports);
    }
  }
  
  // Deduplicate
  for (const source in merged) {
    merged[source] = [...new Set(merged[source])];
  }
  
  return merged;
}

/**
 * Process a multi-file component directory
 */
async function processMultiFileComponent(dirPath, componentName) {
  const files = await fs.readdir(dirPath);
  const componentFiles = files.filter(f => 
    (f.endsWith('.tsx') || f.endsWith('.ts')) && !f.startsWith('.')
  );
  
  const fileEntries = [];
  const allDependencies = new Set(['@c4/reactui']);
  let allImportMaps = [];
  let description = '';
  
  // Read all files and collect data
  for (const file of componentFiles) {
    const filePath = path.join(dirPath, file);
    const content = await fs.readFile(filePath, 'utf8');
    
    // Use first file's content for description
    if (!description) {
      description = extractDescription(content, componentName);
    }
    
    // Collect dependencies
    if (content.includes('@c4/shad-icons')) {
      allDependencies.add('@c4/shad-icons');
    }
    
    // Extract imports
    const importMap = extractImportMap(content);
    allImportMaps.push(importMap);
    
    // Add file entry
    fileEntries.push({
      name: file,
      content: content
    });
  }
  
  // Sort files: index.ts last, context files before components
  fileEntries.sort((a, b) => {
    if (a.name.includes('index')) return 1;
    if (b.name.includes('index')) return -1;
    if (a.name.includes('context')) return -1;
    if (b.name.includes('context')) return 1;
    return a.name.localeCompare(b.name);
  });
  
  return {
    name: componentName,
    description: description,
    type: 'components:ui',
    dependencies: Array.from(allDependencies),
    registryDependencies: [],
    files: fileEntries,
    tailwind: {
      config: {
        theme: {
          extend: {}
        }
      }
    },
    cssVars: {},
    meta: {
      importMap: mergeImportMaps(...allImportMaps)
    }
  };
}

/**
 * Process a single-file component
 */
async function processSingleFileComponent(filePath) {
  const content = await fs.readFile(filePath, 'utf8');
  const fileName = path.basename(filePath, '.tsx');
  const componentName = fileName;
  
  const description = extractDescription(content, componentName);
  
  // Determine dependencies
  const dependencies = ['@c4/reactui'];
  if (content.includes('@c4/shad-icons')) {
    dependencies.push('@c4/shad-icons');
  }
  
  // Extract imports for importMap
  const importMap = extractImportMap(content);
  
  return {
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
}

async function buildRegistry() {
  try {
    // Read template
    const template = await fs.readJson(TEMPLATE_FILE);
    
    const entries = await fs.readdir(COMPONENTS_DIR);
    const singleFileComponents = [];
    const multiFileComponents = [];
    
    // Classify entries
    for (const entry of entries) {
      const entryPath = path.join(COMPONENTS_DIR, entry);
      const stat = await fs.stat(entryPath);
      
      if (stat.isDirectory()) {
        // Check if multi-file component
        if (await isMultiFileComponent(entryPath)) {
          multiFileComponents.push({ path: entryPath, name: entry });
        } else {
          // Directory with single files (old structure)
          const files = await fs.readdir(entryPath);
          const tsxFiles = files.filter(file => file.endsWith('.tsx'));
          for (const file of tsxFiles) {
            singleFileComponents.push(path.join(entryPath, file));
          }
        }
      } else if (entry.endsWith('.tsx')) {
        singleFileComponents.push(entryPath);
      }
    }
    
    console.log(`📦 Found ${singleFileComponents.length} single-file components`);
    console.log(`📦 Found ${multiFileComponents.length} multi-file components`);
    
    // Process single-file components
    for (const filePath of singleFileComponents) {
      const component = await processSingleFileComponent(filePath);
      template.components[component.name] = component;
      console.log(`✅ Added ${component.name} (single file)`);
    }
    
    // Process multi-file components
    for (const { path: dirPath, name: componentName } of multiFileComponents) {
      const component = await processMultiFileComponent(dirPath, componentName);
      template.components[component.name] = component;
      console.log(`✅ Added ${component.name} (${component.files.length} files)`);
    }
    
    // Write registry
    await fs.writeJson(REGISTRY_FILE, template, { spaces: 2 });
    console.log('\n✅ Registry built successfully!');
    console.log(`📊 Total components: ${Object.keys(template.components).length}`);
    
  } catch (error) {
    console.error('❌ Error building registry:', error);
    process.exit(1);
  }
}

buildRegistry();