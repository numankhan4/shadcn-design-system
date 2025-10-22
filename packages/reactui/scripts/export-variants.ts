/**
 * Utility to automatically add exports for non-exported variant definitions
 * Usage: node scripts/export-variants.js
 * or: ts-node scripts/export-variants.ts
 */

import * as fs from 'fs';
import * as path from 'path';

// Directory to scan
const COMPONENTS_DIR = path.join(process.cwd(), 'components', 'ui');

// Variant patterns to look for
const VARIANT_PATTERNS = [
    'alertVariants',
    'badgeVariants',
    'buttonVariants',
    'buttonGroupVariants',
    'emptyMediaVariants',
    'fieldVariants',
    'inputGroupAddonVariants',
    'inputGroupButtonVariants',
    'itemVariants',
    'itemMediaVariants',
    'sidebarMenuButtonVariants',
    'toggleVariants',
];

interface VariantInfo {
    name: string;
    isExported: boolean;
    file: string;
}

/**
 * Check if a variant is already exported in the file
 */
function isVariantExported(content: string, variantName: string): boolean {
    // Check for direct export
    const exportPatterns = [
        new RegExp(`export\\s+const\\s+${variantName}\\s*=`, 'm'),
        new RegExp(`export\\s*{[^}]*\\b${variantName}\\b[^}]*}`, 'm'),
    ];

    return exportPatterns.some(pattern => pattern.test(content));
}

/**
 * Check if a variant is defined in the file
 */
function isVariantDefined(content: string, variantName: string): boolean {
    const definePattern = new RegExp(`(?:const|let|var)\\s+${variantName}\\s*=\\s*cva\\s*\\(`, 'm');
    return definePattern.test(content);
}

/**
 * Find all variants in a file
 */
function findVariantsInFile(filePath: string): VariantInfo[] {
    const content = fs.readFileSync(filePath, 'utf-8');
    const fileName = path.basename(filePath);
    const variants: VariantInfo[] = [];

    for (const variantName of VARIANT_PATTERNS) {
        if (isVariantDefined(content, variantName)) {
            variants.push({
                name: variantName,
                isExported: isVariantExported(content, variantName),
                file: fileName,
            });
        }
    }

    return variants;
}

/**
 * Add variant to existing export statement
 */
function addToExistingExport(content: string, variantName: string): string {
    // Find the last export statement (using [\s\S] instead of . with 's' flag for broader compatibility)
    const exportRegex = /export\s*{([\s\S]*?)}/g;
    const matches = Array.from(content.matchAll(exportRegex));
    
    if (matches.length === 0) {
        return content;
    }

    const lastMatch = matches[matches.length - 1];
    const existingExports = lastMatch[1];
    
    // Parse existing exports, filtering out empty entries
    const exportsList = existingExports
        .split(',')
        .map(e => e.trim())
        .filter(e => e.length > 0);
    
    // Check if variant is already in exports
    if (exportsList.includes(variantName)) {
        return content;
    }

    // Add variant to exports list
    exportsList.push(variantName);
    
    // Create properly formatted export statement
    const newExportStatement = `export {\n  ${exportsList.join(',\n  ')}\n}`;
    
    return content.replace(lastMatch[0], newExportStatement);
}

/**
 * Create new export statement if none exists
 */
function createNewExport(content: string, variantNames: string[]): string {
    const exportStatement = `\nexport {\n  ${variantNames.join(',\n  ')}\n}`;
    return content + exportStatement;
}

/**
 * Add exports for non-exported variants in a file
 */
function addExportsToFile(filePath: string, dryRun: boolean = false): boolean {
    const content = fs.readFileSync(filePath, 'utf-8');
    const variants = findVariantsInFile(filePath);
    
    // Find variants that need to be exported
    const variantsToExport = variants.filter(v => !v.isExported);
    
    if (variantsToExport.length === 0) {
        return false;
    }

    console.log(`\n📝 ${path.basename(filePath)}:`);
    variantsToExport.forEach(v => {
        console.log(`   + Adding export for: ${v.name}`);
    });

    if (dryRun) {
        return true;
    }

    let newContent = content;
    
    // Check if file has any export statements
    const hasExports = /export\s*{/.test(content);
    
    if (hasExports) {
        // Add to existing export
        for (const variant of variantsToExport) {
            newContent = addToExistingExport(newContent, variant.name);
        }
    } else {
        // Create new export statement
        newContent = createNewExport(newContent, variantsToExport.map(v => v.name));
    }

    // Write back to file
    fs.writeFileSync(filePath, newContent, 'utf-8');
    
    return true;
}

/**
 * Scan all files in components/ui directory
 */
function scanAndExportVariants(dryRun: boolean = false): void {
    console.log('🔍 Scanning components/ui directory...\n');
    
    if (!fs.existsSync(COMPONENTS_DIR)) {
        console.error(`❌ Directory not found: ${COMPONENTS_DIR}`);
        return;
    }

    const files = fs.readdirSync(COMPONENTS_DIR)
        .filter(file => file.endsWith('.tsx') || file.endsWith('.ts'))
        .filter(file => !file.endsWith('.test.tsx') && !file.endsWith('.test.ts'))
        .map(file => path.join(COMPONENTS_DIR, file));

    let modifiedCount = 0;
    const allVariants: Record<string, VariantInfo[]> = {};

    // First, collect all variants
    for (const file of files) {
        const variants = findVariantsInFile(file);
        if (variants.length > 0) {
            allVariants[path.basename(file)] = variants;
        }
    }

    // Display summary
    console.log('📊 Variants found:\n');
    for (const [fileName, variants] of Object.entries(allVariants)) {
        console.log(`${fileName}:`);
        variants.forEach(v => {
            const status = v.isExported ? '✅ Exported' : '❌ Not exported';
            console.log(`  ${v.name} - ${status}`);
        });
    }

    if (dryRun) {
        console.log('\n🔍 DRY RUN MODE - No files will be modified');
        console.log('Run without --dry-run to apply changes\n');
    }

    // Apply changes
    for (const file of files) {
        if (addExportsToFile(file, dryRun)) {
            modifiedCount++;
        }
    }

    if (!dryRun && modifiedCount > 0) {
        console.log(`\n✅ Successfully modified ${modifiedCount} file(s)`);
        console.log('💡 Tip: Run your linter/formatter to ensure consistent formatting');
    } else if (modifiedCount === 0) {
        console.log('\n✨ All variants are already exported!');
    }
}

// CLI interface
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run') || args.includes('-d');

if (args.includes('--help') || args.includes('-h')) {
    console.log(`
Usage: node scripts/export-variants.js [options]

Options:
  --dry-run, -d    Show what would be changed without modifying files
  --help, -h       Show this help message

Examples:
  node scripts/export-variants.js          # Apply changes
  node scripts/export-variants.js --dry-run # Preview changes
`);
    process.exit(0);
}

// Run the script
scanAndExportVariants(dryRun);
