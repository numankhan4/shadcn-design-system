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
const crypto = require('crypto');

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
// Simple Backup System
// ============================================================================

/**
 * Create backup only if it doesn't exist
 */
function createBackupIfNeeded(componentName, originalContent) {
  const backupFile = path.join(BACKUP_DIR, `${componentName}.backup.tsx`);
  
  if (!fs.existsSync(backupFile)) {
    fs.writeFileSync(backupFile, originalContent, 'utf8');
    console.log(`   💾 Backup created: ${componentName}.backup.tsx`);
    return true;
  }
  return false;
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

  if (method === 'PARTIAL_REPLACEMENT' || (method === 'AUTO_DETECT' && (override.overrides || override.classes))) {
    // Partial replacement: replace specific classes
    let updatedClasses = originalClasses;
    const replacements = [];
    
    // Support both 'overrides' and 'classes' property names
    const classesToReplace = override.overrides || override.classes || [];

    for (const classOverride of classesToReplace) {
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
 */
function replaceDirectClasses(content, replacements) {
  let modified = content;
  let replacedCount = 0;
  const replacementDetails = [];

  for (const { find, replace, reason, dataSlot } of replacements) {
    if (dataSlot) {
      // Find the element with data-slot, then find className within its tag (can span multiple lines)
      const tagPattern = new RegExp(
        `<[^>]*data-slot\\s*=\\s*["']${escapeRegex(dataSlot)}["'][^>]*>`,
        'ms'
      );

      const tagMatch = modified.match(tagPattern);
      if (!tagMatch) {
        continue;
      }

      const tag = tagMatch[0];
      const classNamePattern = /className\s*=\s*{?cn?\s*\(\s*["']([^"']*)["']/;
      const classMatch = tag.match(classNamePattern);

      if (classMatch) {
        const oldClassString = classMatch[1];
        const classes = oldClassString.split(/\s+/);
        const newClasses = classes.map(cls => cls === find ? replace : cls);
        const newClassString = newClasses.join(' ');

        if (newClassString !== oldClassString) {
          const oldTag = tag;
          const newTag = oldTag.replace(classMatch[0], classMatch[0].replace(oldClassString, newClassString));
          modified = modified.replace(oldTag, newTag);
          replacedCount++;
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

  // Write changes only if needed
  if (changesApplied > 0) {
    const updatedContent = content.substring(0, cvaConfig.cvaStart) +
                           newCVACode +
                           content.substring(cvaConfig.cvaEnd);

    // Only proceed if content actually changed
    if (updatedContent !== originalContent) {
      createBackupIfNeeded(componentName, originalContent);
      fs.writeFileSync(filePath, updatedContent, 'utf8');
    } else {
      console.log(`   ℹ️  No actual changes needed (already applied)`);
      return { changes: 0, details };
    }
  }

  return { changes: changesApplied, details };
}

/**
 * Apply accessibility enhancements (code-level changes, not just CSS)
 * Configuration-driven approach for dynamic and reusable enhancements
 */
function applyAccessibilityEnhancements(content, componentName, baseConfig) {
  let modifiedContent = content;
  let appliedChanges = 0;
  const appliedSteps = [];
  
  if (baseConfig._method !== 'ACCESSIBILITY_ENHANCEMENT') {
    return { modified: content, applied: false, reason: 'Not an accessibility enhancement' };
  }

  // Get enhancement steps from config
  const enhancements = baseConfig._enhancements || [];
  
  if (enhancements.length === 0) {
    return { modified: content, applied: false, reason: 'No enhancements defined in config' };
  }

  // Process each enhancement step
  for (const enhancement of enhancements) {
    const { type, checkExists, pattern, replacement, insertAfter, code, addAttribute } = enhancement;

    // Step 1: Check if already applied (skip if exists)
    if (checkExists && modifiedContent.includes(checkExists)) {
      console.log(`      ⏭️  Skipped: ${enhancement.description || 'Enhancement'} (already exists)`);
      continue;
    }

    // Step 2: Insert code after a pattern
    if (type === 'INSERT_CODE' && insertAfter && code) {
      try {
        const insertPattern = new RegExp(insertAfter, 's');
        const match = modifiedContent.match(insertPattern);
        
        if (match) {
          modifiedContent = modifiedContent.replace(insertPattern, match[0] + code);
          appliedChanges++;
          appliedSteps.push(enhancement.description || 'Code inserted');
        } else {
          console.log(`      ⚠️  Pattern not found: ${insertAfter.substring(0, 50)}...`);
        }
      } catch (error) {
        console.log(`      ❌ Error with INSERT_CODE: ${error.message}`);
      }
    }

    // Step 3: Add attribute to an element
    if (type === 'ADD_ATTRIBUTE' && addAttribute) {
      try {
        const { element, attribute, value, beforeAttribute } = addAttribute;
        
        // Find element and add attribute before specified attribute (e.g., before className)
        const elementPattern = new RegExp(
          `(<${escapeRegex(element)}\\s+[^>]*?)(${escapeRegex(beforeAttribute)}=)`,
          'gs'
        );
        
        const attributeCode = `${attribute}=${value}\n          `;
        const replaced = modifiedContent.replace(elementPattern, `$1${attributeCode}$2`);
        
        if (replaced !== modifiedContent) {
          modifiedContent = replaced;
          appliedChanges++;
          appliedSteps.push(enhancement.description || `Added ${attribute} to ${element}`);
        } else {
          console.log(`      ⚠️  Element not found: ${element}`);
        }
      } catch (error) {
        console.log(`      ❌ Error with ADD_ATTRIBUTE: ${error.message}`);
      }
    }

    // Step 4: Pattern-based replacement (find and replace)
    if (type === 'REPLACE_PATTERN' && pattern && replacement) {
      try {
        const replacePattern = new RegExp(pattern, 'gs');
        const replaced = modifiedContent.replace(replacePattern, replacement);
        
        if (replaced !== modifiedContent) {
          modifiedContent = replaced;
          appliedChanges++;
          appliedSteps.push(enhancement.description || 'Pattern replaced');
        } else {
          console.log(`      ⚠️  Pattern not found: ${pattern.substring(0, 50)}...`);
        }
      } catch (error) {
        console.log(`      ❌ Error with REPLACE_PATTERN: ${error.message}`);
      }
    }
  }

  if (appliedChanges > 0) {
    return { 
      modified: modifiedContent, 
      applied: true, 
      reason: `Applied ${appliedChanges} enhancement(s)`,
      steps: appliedSteps
    };
  }
  
  return { modified: content, applied: false, reason: 'No enhancements could be applied' };
}

/**
 * Process non-CVA components with direct class replacements
 */
function processAsNonCVAComponent(content, originalContent, filePath, componentName, componentMappings) {
  let modifiedContent = content;
  let changesApplied = 0;
  const details = [];

  // Check for accessibility enhancements first
  for (const [targetFunction, baseConfig] of Object.entries(componentMappings.base || {})) {
    if (targetFunction.startsWith('_')) continue;
    
    if (baseConfig._method === 'ACCESSIBILITY_ENHANCEMENT') {
      const result = applyAccessibilityEnhancements(modifiedContent, componentName, baseConfig);
      
      if (result.applied) {
        modifiedContent = result.modified;
        changesApplied++;
        
        details.push({
          component: componentName,
          location: targetFunction,
          method: 'ACCESSIBILITY_ENHANCEMENT',
          changes: baseConfig._changes || [],
          status: `✅ ${result.reason}`
        });
        
        console.log(`   ✅ ${targetFunction} - ${result.reason}`);
        if (baseConfig._changes) {
          baseConfig._changes.forEach(change => {
            console.log(`      • ${change}`);
          });
        }
      } else {
        details.push({
          component: componentName,
          location: targetFunction,
          status: `ℹ️  ${result.reason}`
        });
        console.log(`   ℹ️  ${targetFunction} - ${result.reason}`);
      }
      continue; // Skip normal class replacement processing
    }
  }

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

  // Write changes only if needed
  if (changesApplied > 0) {
    // Only proceed if content actually changed
    if (modifiedContent !== originalContent) {
      createBackupIfNeeded(componentName, originalContent);
      fs.writeFileSync(filePath, modifiedContent, 'utf8');
    } else {
      console.log(`   ℹ️  No actual changes needed (already applied)`);
      return { changes: 0, details };
    }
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
