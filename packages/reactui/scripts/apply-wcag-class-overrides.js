#!/usr/bin/env node

/**
 * WCAG Class Override Applier (Enhanced - Selective Override Support)
 * 
 * Maps WCAG-compliant variables from design tokens to Tailwind class patterns
 * and injects them into CVA variant definitions.
 * 
 * Supports:
 * - Full variant replacement (replace entire class string)
 * - Partial class replacement (replace only specific classes within variant)
 * - Pattern-based matching (use regex or string matching)
 * 
 * Usage: node scripts/apply-wcag-class-overrides.js
 */

const fs = require('fs');
const path = require('path');

// ============================================================================
// Configuration
// ============================================================================

const WCAG_MAPPING_FILE = path.join(__dirname, '../.wcag/wcag-class-mappings.json');
const COMPONENTS_DIR = path.join(__dirname, '../src/components/ui');
const BACKUP_DIR = path.join(__dirname, '../.wcag/backups');
const REPORT_FILE = path.join(__dirname, '../.wcag/override-report.json');

// Create directories if don't exist
[BACKUP_DIR, path.dirname(REPORT_FILE)].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// ============================================================================
// Default Mapping Template
// ============================================================================

function createDefaultMappingFile() {
  const defaultMapping = {
    _comment: "WCAG Class Override Mappings - Flexible Configuration",
    _description: "Support for full variant replacement OR partial class replacement",
    _usage: {
      "FULL_REPLACEMENT": {
        "description": "Replace entire class string for a variant",
        "format": {
          "original": "bg-primary text-primary-foreground hover:bg-primary/90",
          "wcag": "bg-[var(--color-primary-99)] text-[var(--color-primary-0)] hover:bg-[var(--color-primary-85)]"
        }
      },
      "PARTIAL_REPLACEMENT": {
        "description": "Replace only specific classes within a variant",
        "format": {
          "classes": [
            {
              "find": "bg-primary",
              "replace": "bg-[var(--color-primary-99)]"
            },
            {
              "find": "text-primary-foreground",
              "replace": "text-[var(--color-primary-0)]"
            },
            {
              "find": "hover:bg-primary/90",
              "replace": "hover:bg-[var(--color-primary-85)]"
            }
          ]
        }
      }
    },
    button: {
      variant: {
        default: {
          _method: "PARTIAL_REPLACEMENT",
          classes: [
            {
              find: "bg-primary",
              replace: "bg-[var(--color-primary-99)]",
              reason: "Primary background - WCAG AAA"
            },
            {
              find: "text-primary-foreground",
              replace: "text-[var(--color-primary-0)]",
              reason: "Primary foreground - white for contrast"
            },
            {
              find: "hover:bg-primary/90",
              replace: "hover:bg-[var(--color-primary-85)]",
              reason: "Hover state - darker shade"
            }
          ]
        },
        destructive: {
          _method: "PARTIAL_REPLACEMENT",
          classes: [
            {
              find: "bg-destructive",
              replace: "bg-[var(--color-error-100)]",
              reason: "Destructive background"
            },
            {
              find: "hover:bg-destructive/90",
              replace: "hover:bg-[var(--color-error-90)]",
              reason: "Hover state"
            }
          ]
        },
        secondary: {
          _method: "PARTIAL_REPLACEMENT",
          classes: [
            {
              find: "bg-secondary",
              replace: "bg-[var(--color-neutral-90)]"
            },
            {
              find: "text-secondary-foreground",
              replace: "text-[var(--color-neutral-10)]"
            }
          ]
        }
      }
    }
  };

  return defaultMapping;
}

function loadWCAGMapping() {
  if (!fs.existsSync(WCAG_MAPPING_FILE)) {
    console.log(`📋 Creating default WCAG mapping file: ${WCAG_MAPPING_FILE}`);
    const defaultMapping = createDefaultMappingFile();
    fs.writeFileSync(WCAG_MAPPING_FILE, JSON.stringify(defaultMapping, null, 2), 'utf8');
    console.log('   📖 Edit this file with your mappings (full or partial replacements)\n');
    return defaultMapping;
  }

  return JSON.parse(fs.readFileSync(WCAG_MAPPING_FILE, 'utf8'));
}

// ============================================================================
// Flexible Class Replacement Engine
// ============================================================================

/**
 * Determine override method and apply accordingly
 */
function applyOverride(originalClasses, override) {
  const method = override._method || 'AUTO_DETECT';

  if (method === 'FULL_REPLACEMENT' || (method === 'AUTO_DETECT' && override.wcag && !override.overrides)) {
    // Full replacement: replace entire class string
    return {
      type: 'FULL',
      before: originalClasses,
      after: override.wcag
    };
  }

  if (method === 'PARTIAL_REPLACEMENT' || (method === 'AUTO_DETECT' && override.overrides)) {
    // Partial replacement: replace specific classes
    let updatedClasses = originalClasses;
    const replacements = [];

    for (const classOverride of override.overrides) {
      const { find, replace, reason } = classOverride;
      // Use looser boundary matching for Tailwind classes with modifiers (e.g., hover:bg-primary/90)
      // Match: space + class + (space or end of string)
      const pattern = new RegExp(`(^|\\s)${escapeRegex(find)}(?=\\s|$)`);

      if (pattern.test(updatedClasses)) {
        updatedClasses = updatedClasses.replace(pattern, `$1${replace}`);
        replacements.push({
          find,
          replace,
          reason: reason || ''
        });
      }
    }

    return {
      type: 'PARTIAL',
      before: originalClasses,
      after: updatedClasses,
      replacements: replacements,
      appliedCount: replacements.length
    };
  }

  return null;
}

/**
 * Escape special regex characters
 */
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ============================================================================
// CVA Extraction & Injection
// ============================================================================

/**
 * Extract CVA configuration from component file
 */
function extractCVAConfig(content) {
  const cvaMatch = content.match(/const\s+(\w+Variants)\s*=\s*cva\s*\(/);
  if (!cvaMatch) return null;

  const variantName = cvaMatch[1];
  const cvaStart = content.indexOf(cvaMatch[0]);

  // Find matching closing parenthesis
  let parenCount = 0;
  let cvaEnd = cvaStart;
  let foundParen = false;

  for (let i = cvaStart; i < content.length; i++) {
    if (content[i] === '(') {
      parenCount++;
      foundParen = true;
    } else if (content[i] === ')') {
      parenCount--;
      if (foundParen && parenCount === 0) {
        cvaEnd = i + 1;
        break;
      }
    }
  }

  const cvaCode = content.substring(cvaStart, cvaEnd);

  return {
    variantName,
    cvaStart,
    cvaEnd,
    cvaCode,
    fullMatch: cvaMatch[0]
  };
}

/**
 * Replace variant class value in CVA definition
 * Supports both full and partial replacements
 */
function replaceCVAClasses(cvaCode, variantType, variantValue, newClasses) {
  // Pattern to find: variant: { ..., "value": "classes", ... } or value: "classes"
  // Allow whitespace including newlines between colon and quotes
  const escapedValue = escapeRegex(variantValue);
  
  // Try pattern with quotes around value first: "default": "classes"
  let pattern = new RegExp(
    `["']${escapedValue}["']\\s*:\\s*["']([^"']+)["']`,
    's'
  );

  let match = cvaCode.match(pattern);
  if (!match) {
    // Try without quotes: default: "classes"
    pattern = new RegExp(
      `${escapedValue}\\s*:\\s*["']([^"']+)["']`,
      's'
    );
    match = cvaCode.match(pattern);
  }
  
  if (!match) {
    return null; // Pattern not found
  }

  // Replace with new classes - preserve the original quote style and structure
  const originalQuote = match[0][match[0].length - 1]; // Get the quote char at end
  const replacement = match[0].replace(match[1], newClasses);
  const newCode = cvaCode.replace(pattern, replacement);

  return newCode;
}

/**
 * Replace classes directly in className attributes (for non-CVA components)
 * Supports data-slot targeting for precise element selection
 * Handles both cn() calls and direct className strings
 */
function replaceDirectClasses(content, replacements) {
  let modified = content;
  let replacedCount = 0;
  const replacementDetails = [];

  for (const { find, replace, reason, dataSlot } of replacements) {
    let replaced = false;

    if (dataSlot) {
      // APPROACH 1: Target direct className with data-slot
      // Pattern: data-slot="progress-indicator" className="bg-primary ..."
      // or: className="bg-primary ..." ... data-slot="progress-indicator"
      const directClassPattern = new RegExp(
        `(<[^>]*data-slot\\s*=\\s*["']${escapeRegex(dataSlot)}["'][^>]*className\\s*=\\s*["'])([^"']*)(["'][^>]*>)`,
        's'
      );

      let directMatch = modified.match(directClassPattern);
      if (!directMatch) {
        // Try reverse order: className before data-slot
        const reversePattern = new RegExp(
          `(<[^>]*className\\s*=\\s*["'])([^"']*)([^>]*data-slot\\s*=\\s*["']${escapeRegex(dataSlot)}["'][^>]*>)`,
          's'
        );
        directMatch = modified.match(reversePattern);
      }

      if (directMatch) {
        const classString = directMatch[2];
        if (classString.includes(find)) {
          const newClassString = classString.replace(
            new RegExp(`\\b${escapeRegex(find)}\\b`),
            replace
          );

          if (newClassString !== classString) {
            const oldFull = directMatch[0];
            const newFull = oldFull.replace(classString, newClassString);
            modified = modified.replace(oldFull, newFull);
            replacedCount++;
            replaced = true;
            replacementDetails.push({
              find,
              replace,
              reason: reason || '',
              dataSlot: dataSlot,
              type: 'direct-className'
            });
          }
        }
      }

      // APPROACH 2: cn() calls within data-slot element
      if (!replaced) {
        const cnCallPattern = /cn\s*\(\s*([^)]+?)\s*\)/gs;
        let match;
        const matches = [];

        while ((match = cnCallPattern.exec(content)) !== null) {
          matches.push({
            full: match[0],
            content: match[1],
            index: match.index,
            endIndex: match.index + match[0].length
          });
        }

        // Process cn() matches
        for (const matchObj of matches) {
          const cnContent = matchObj.content;

          // Check if this cn() is within the right data-slot element
          const beforeCn = content.substring(Math.max(0, matchObj.index - 200), matchObj.index);
          const hasDataSlot = new RegExp(`data-slot\\s*=\\s*["']${escapeRegex(dataSlot)}["']`).test(beforeCn);
          
          if (!hasDataSlot) continue;

          // Check if this cn() call contains the class string we're looking for
          if (cnContent.includes(find)) {
            const stringPattern = new RegExp(`["']([^"']*${escapeRegex(find)}[^"']*)["']`, 'g');
            const newCnContent = cnContent.replace(stringPattern, (stringMatch, classString) => {
              const newClassString = classString.replace(
                new RegExp(`\\b${escapeRegex(find)}\\b`),
                replace
              );
              return stringMatch.replace(classString, newClassString);
            });

            if (newCnContent !== cnContent) {
              const oldCall = matchObj.full;
              const newCall = oldCall.replace(cnContent, newCnContent);
              modified = modified.replace(oldCall, newCall);
              replacedCount++;
              replacementDetails.push({
                find,
                replace,
                reason: reason || '',
                dataSlot: dataSlot,
                type: 'cn-call'
              });
              break;
            }
          }
        }
      }
    } else {
      // No data-slot targeting - replace in all cn() calls
      const cnCallPattern = /cn\s*\(\s*([^)]+?)\s*\)/gs;
      let match;

      while ((match = cnCallPattern.exec(content)) !== null) {
        const cnContent = match[1];
        
        if (cnContent.includes(find)) {
          const stringPattern = new RegExp(`["']([^"']*${escapeRegex(find)}[^"']*)["']`, 'g');
          const newCnContent = cnContent.replace(stringPattern, (stringMatch, classString) => {
            const newClassString = classString.replace(
              new RegExp(`\\b${escapeRegex(find)}\\b`),
              replace
            );
            return stringMatch.replace(classString, newClassString);
          });

          if (newCnContent !== cnContent) {
            const oldCall = match[0];
            const newCall = oldCall.replace(cnContent, newCnContent);
            modified = modified.replace(oldCall, newCall);
            replacedCount++;
            replacementDetails.push({
              find,
              replace,
              reason: reason || '',
              type: 'cn-call'
            });
          }
        }
      }
    }
  }

  return { modified, replacedCount, replacementDetails };
}

// ============================================================================
// Component Processing
// ============================================================================

/**
 * Apply WCAG mappings to a component
 */
function applyWCAGMappingsToComponent(filePath, componentName, componentMappings) {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;

  // Extract CVA config
  const cvaConfig = extractCVAConfig(content);
  
  if (cvaConfig) {
    // Process as CVA component (with variants)
    return processAsCVAComponent(content, originalContent, filePath, componentName, componentMappings, cvaConfig);
  } else if (componentMappings.base) {
    // Process as non-CVA component (direct class replacements)
    return processAsNonCVAComponent(content, originalContent, filePath, componentName, componentMappings);
  } else {
    console.log(`   ⚠️  No CVA config or base mappings found`);
    return { changes: 0, details: [] };
  }
}

/**
 * Process CVA-based components with variants
 */
function processAsCVAComponent(content, originalContent, filePath, componentName, componentMappings, cvaConfig) {
  // DEBUG: Log the CVA code snippet to understand structure
  // fs.writeFileSync(path.join(__dirname, '../.wcag/debug-cva.js'), cvaConfig.cvaCode, 'utf8');
  
  // DEBUG: Log what we're iterating
  // console.log(`   [DEBUG] componentMappings.variant keys:`, Object.keys(componentMappings.variant || {}));

  let changesApplied = 0;
  let newCVACode = cvaConfig.cvaCode;
  const details = [];

  // Apply each mapping - iterate variant values (default, destructive, etc.)
  for (const [variantValue, overrideConfig] of Object.entries(componentMappings.variant || {})) {
    // variantValue = "default", "destructive", etc.
    // overrideConfig = { _method: "...", overrides: [...], ... }
    
    // Skip metadata fields
    if (variantValue.startsWith('_')) continue;

    // Get original classes from CVA
    let originalMatch = newCVACode.match(
      new RegExp(`"${escapeRegex(variantValue)}"\\s*:\\s*["']([^"']+)["']`, 's')
    );
    if (!originalMatch) {
      // Try without quotes around value
      originalMatch = newCVACode.match(
        new RegExp(`${escapeRegex(variantValue)}\\s*:\\s*["']([^"']+)["']`, 's')
      );
      if (!originalMatch) {
        continue;
      }
    }

    const originalClasses = originalMatch[1];

    // Apply override (full or partial)
    const result = applyOverride(originalClasses, overrideConfig);
    if (!result) continue;

    // Replace in CVA code
    const replaced = replaceCVAClasses(
      newCVACode,
      "variant",
      variantValue,
      result.after
    );

    if (replaced) {
      // Only count as change if there were actual replacements
      const hasActualChanges = result.type === 'FULL' || result.appliedCount > 0;
      
      if (hasActualChanges) {
        newCVACode = replaced;
        changesApplied++;

        details.push({
          component: componentName,
          variant: `variant/${variantValue}`,
          method: result.type,
          original: result.before.substring(0, 60),
          updated: result.after.substring(0, 60),
          fullReplacements: result.type === 'FULL' ? 1 : undefined,
          partialReplacements: result.replacements,
          status: '✅ Applied'
        });

        // Log summary
        if (result.type === 'FULL') {
          console.log(`   ✅ ${variantValue} (FULL)`);
          console.log(`      "${result.before.substring(0, 50)}..." → "${result.after.substring(0, 50)}..."`);
        } else {
          console.log(`   ✅ ${variantValue} (PARTIAL - ${result.appliedCount} classes)`);
          result.replacements.forEach(r => {
            console.log(`      • "${r.find}" → "${r.replace}" ${r.reason ? `(${r.reason})` : ''}`);
          });
        }
      } else {
        details.push({
          component: componentName,
          variant: `variant/${variantValue}`,
          status: '⚠️ No matching classes found to replace'
        });
        console.log(`   ⚠️  ${variantValue}: no matching classes found`);
      }
    } else {
      details.push({
        component: componentName,
        variant: `variant/${variantValue}`,
        status: '⚠️ Pattern not found'
      });
      console.log(`   ⚠️  ${variantValue}: pattern not found`);
    }
  }

  // Write changes
  if (changesApplied > 0) {
    content = content.substring(0, cvaConfig.cvaStart) +
              newCVACode +
              content.substring(cvaConfig.cvaEnd);

    // Create backup
    const backupFile = path.join(BACKUP_DIR, `${componentName}.backup.tsx`);
    fs.writeFileSync(backupFile, originalContent, 'utf8');

    // Write updated file
    fs.writeFileSync(filePath, content, 'utf8');
  }

  return { changes: changesApplied, details };
}

/**
 * Process non-CVA components with direct class replacements
 */
function processAsNonCVAComponent(content, originalContent, filePath, componentName, componentMappings) {
  let modifiedContent = content;
  let changesApplied = 0;
  const details = [];

  // Process base class replacements
  for (const [targetFunction, baseConfig] of Object.entries(componentMappings.base || {})) {
    if (targetFunction.startsWith('_')) continue;

    const overrides = baseConfig.overrides || [];
    if (overrides.length === 0) continue;

    const result = replaceDirectClasses(modifiedContent, overrides);
    
    if (result.replacedCount > 0) {
      modifiedContent = result.modified;
      changesApplied += result.replacedCount;

      result.replacementDetails.forEach(detail => {
        details.push({
          component: componentName,
          location: targetFunction,
          method: 'DIRECT_CLASS',
          find: detail.find,
          replace: detail.replace,
          reason: detail.reason,
          status: '✅ Applied'
        });

        console.log(`   ✅ ${targetFunction}`);
        console.log(`      • "${detail.find}" → "${detail.replace}" ${detail.reason ? `(${detail.reason})` : ''}`);
      });
    } else {
      details.push({
        component: componentName,
        location: targetFunction,
        status: '⚠️ No matching classes found'
      });
    }
  }

  // Write changes
  if (changesApplied > 0) {
    // Create backup
    const backupFile = path.join(BACKUP_DIR, `${componentName}.backup.tsx`);
    fs.writeFileSync(backupFile, originalContent, 'utf8');

    // Write updated file
    fs.writeFileSync(filePath, modifiedContent, 'utf8');
  }

  return { changes: changesApplied, details };
}

// ============================================================================
// Reporting
// ============================================================================

function generateReport(allDetails) {
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      totalComponents: allDetails.length,
      totalChanges: allDetails.reduce((sum, d) => sum + d.changes, 0),
      successfulComponents: allDetails.filter(d => d.changes > 0).length,
      skippedComponents: allDetails.filter(d => d.changes === 0).length
    },
    details: allDetails.flatMap(d => d.details)
  };

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), 'utf8');
  return report;
}

// ============================================================================
// Main Execution
// ============================================================================

function main() {
  console.log('🎨 WCAG Class Override Applier (Flexible Mode)\n');
  console.log('📖 Loading WCAG mappings...');

  const wcagMapping = loadWCAGMapping();

  // Filter out comment/description fields
  const componentMappings = Object.entries(wcagMapping).filter(
    ([key]) => !key.startsWith('_')
  );

  if (componentMappings.length === 0) {
    console.log('❌ No component mappings found');
    console.log(`   Edit: ${WCAG_MAPPING_FILE}`);
    process.exit(1);
  }

  console.log(`📦 Found ${componentMappings.length} components to process\n`);

  const allDetails = [];
  let totalChanges = 0;
  let processedComponents = 0;

  // Process each component
  for (const [componentName, mappings] of componentMappings) {
    // Try both lowercase and capitalized versions (button -> Button.tsx)
    let componentFile = path.join(COMPONENTS_DIR, `${componentName}.tsx`);
    let fileName = `${componentName}.tsx`;
    
    if (!fs.existsSync(componentFile)) {
      // Try capitalized version
      const capitalized = componentName.charAt(0).toUpperCase() + componentName.slice(1);
      componentFile = path.join(COMPONENTS_DIR, `${capitalized}.tsx`);
      fileName = `${capitalized}.tsx`;
    }

    if (!fs.existsSync(componentFile)) {
      console.log(`⏭️  ${componentName}: file not found (${fileName}) (skipping)`);
      continue;
    }

    console.log(`🔄 Processing: ${componentName} (${path.basename(componentFile)})`);
    const result = applyWCAGMappingsToComponent(componentFile, componentName, mappings);

    if (result.changes > 0) {
      console.log(`   ✨ Applied ${result.changes} overrides\n`);
      totalChanges += result.changes;
      processedComponents++;
    } else {
      console.log(`   ℹ️  No changes needed\n`);
    }

    allDetails.push({
      component: componentName,
      changes: result.changes,
      details: result.details
    });
  }

  // Generate report
  const report = generateReport(allDetails);

  // Summary
  console.log('━'.repeat(70));
  console.log('\n📊 Summary:');
  console.log(`   Components processed: ${processedComponents}`);
  console.log(`   Total class overrides applied: ${totalChanges}`);
  console.log(`   Backup location: ${BACKUP_DIR}`);
  console.log(`   Report saved: ${REPORT_FILE}`);

  if (totalChanges > 0) {
    console.log('\n✅ WCAG class overrides applied successfully!');
    console.log('\n📋 Next steps:');
    console.log('   1. Review changes: git diff src/components/ui/');
    console.log('   2. Build: pnpm build');
    console.log('   3. Test: pnpm storybook');
    console.log('   4. Verify contrast in browser');
  } else {
    console.log('\nℹ️  No changes applied');
  }

  console.log('');
}

main();
