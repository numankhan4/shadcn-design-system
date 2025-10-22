#!/usr/bin/env node

/**
 * @fileoverview Create Extended Component Utility
 * @description Generates extended components with proper variant handling
 * 
 * Usage:
 *   node scripts/create-extended-component.mjs
 *
 * Features:
 *  1. Interactive component name input with validation
 *  2. Automatic detection of base component existence
 *  3. Smart variant detection (cva, VariantProps patterns)
 *  4. Type-safe template generation
 *  5. Overwrite protection with user confirmation
 *  6. Automatic PascalCase normalization (field → Field, button-group → ButtonGroup)
 * 
 * @author C4 Design System Team
 * @version 2.1.0
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline";

// Constants
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PATHS = Object.freeze({
  ROOT: path.resolve(__dirname, "../src/components"),
  get UI() { return path.join(this.ROOT, "ui"); },
  get EXTENDED() { return path.join(this.ROOT, "extended"); },
});

const PATTERNS = Object.freeze({
  VARIANT_INDICATORS: /\b(cva\(|Variants|VariantProps)\b/,
  COMPONENT_NAME: /^[A-Z][a-zA-Z0-9]*$/,
  CUSTOM_NAME_SAFE: /^[a-zA-Z][a-zA-Z0-9-]*$/,
  RESERVED_WORDS: new Set([
    'constructor', 'prototype', 'toString', 'valueOf',
    'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable',
    'abstract', 'arguments', 'await', 'boolean', 'break', 'byte',
    'case', 'catch', 'char', 'class', 'const', 'continue',
    'debugger', 'default', 'delete', 'do', 'double', 'else',
    'enum', 'eval', 'export', 'extends', 'false', 'final',
    'finally', 'float', 'for', 'function', 'goto', 'if',
    'implements', 'import', 'in', 'instanceof', 'int', 'interface',
    'let', 'long', 'native', 'new', 'null', 'package', 'private',
    'protected', 'public', 'return', 'short', 'static', 'super',
    'switch', 'synchronized', 'this', 'throw', 'throws', 'transient',
    'true', 'try', 'typeof', 'var', 'void', 'volatile', 'while', 'with', 'yield'
  ])
});

const MESSAGES = Object.freeze({
  HEADER: "🔧 Create Extended Component Utility",
  SEPARATOR: "─".repeat(50),
  PROMPT_CHOICE: "Choose option:\n  [1] Select from existing UI components\n  [2] Enter component name manually\nYour choice (1/2): ",
  PROMPT_SELECT: "Enter the number of component to extend: ",
  PROMPT_NAME: "Enter component name (PascalCase, e.g., Field, Input): ",
  PROMPT_CUSTOM_NAME: "Enter custom name for extended component (e.g., async, form, custom): ",
  PROMPT_CUSTOM_NAME_HINT: "💡 Leave empty to use default name, or enter prefix/suffix like 'async', 'form', etc.",
  PROMPT_OVERWRITE: (name) => `⚠️  ${name} already exists. Overwrite? (y/n): `,
  ERROR_NOT_FOUND: (name) => `❌ Component "${name}" not found in ui/`,
  ERROR_INVALID_NAME: "❌ Invalid component name. Use PascalCase (e.g., MyComponent)",
  ERROR_INVALID_CHOICE: "❌ Invalid choice. Please enter 1 or 2",
  ERROR_INVALID_SELECTION: "❌ Invalid selection",
  ERROR_INVALID_CUSTOM_NAME: "❌ Invalid custom name. Use alphanumeric characters and hyphens only",
  ERROR_RESERVED_WORD: (word) => `❌ "${word}" is a reserved word. Please choose a different name`,
  ERROR_NO_COMPONENTS: "❌ No UI components found",
  ERROR_CREATE_DIR: (dir) => `❌ Failed to create directory: ${dir}`,
  ERROR_WRITE_FILE: (file) => `❌ Failed to write file: ${file}`,
  SUCCESS: (path) => `✅ Extended component created: ${path}`,
  ABORTED: "ℹ️  Operation cancelled",
  AVAILABLE_COMPONENTS: "📦 Available UI Components:",
  SELECTED_COMPONENT: (name) => `✓ Selected: ${name}`,
  INFO_FILE_NAME: (fileName) => `📄 File: ${fileName}.tsx`,
  INFO_COMPONENT_NAME: (componentName) => `🏷️  Component: ${componentName}`,
});

/**
 * Input/Output handler
 */
class IOHandler {
  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  /**
   * Ask a question and return the answer
   * @param {string} question - The question to ask
   * @returns {Promise<string>} User's answer
   */
  ask(question) {
    return new Promise((resolve) => {
      this.rl.question(question, resolve);
    });
  }

  /**
   * Close the readline interface
   */
  close() {
    this.rl.close();
  }

  /**
   * Log info message
   * @param {string} message - Message to log
   */
  info(message) {
    console.log(message);
  }

  /**
   * Log error message
   * @param {string} message - Error message to log
   */
  error(message) {
    console.error(message);
  }

  /**
   * Log success message
   * @param {string} message - Success message to log
   */
  success(message) {
    console.log(message);
  }
}

/**
 * Component validator
 */
class ComponentValidator {
  /**
   * Validate component name format
   * @param {string} name - Component name to validate
   * @returns {boolean} Is valid
   */
  static isValidName(name) {
    return PATTERNS.COMPONENT_NAME.test(name);
  }

  /**
   * Validate custom name
   * @param {string} name - Custom name to validate
   * @returns {{valid: boolean, error?: string}} Validation result
   */
  static validateCustomName(name) {
    if (!name) {
      return { valid: true };
    }

    // Check for valid characters
    if (!PATTERNS.CUSTOM_NAME_SAFE.test(name)) {
      return { 
        valid: false, 
        error: MESSAGES.ERROR_INVALID_CUSTOM_NAME 
      };
    }

    // Check for reserved words
    const lowerName = name.toLowerCase();
    if (PATTERNS.RESERVED_WORDS.has(lowerName)) {
      return { 
        valid: false, 
        error: MESSAGES.ERROR_RESERVED_WORD(name) 
      };
    }

    return { valid: true };
  }

  /**
   * Get all UI components
   * @returns {string[]} List of component names (without .tsx extension)
   */
  static getUIComponents() {
    try {
      if (!fs.existsSync(PATHS.UI)) {
        return [];
      }
      const files = fs.readdirSync(PATHS.UI);
      return files
        .filter(file => file.endsWith('.tsx'))
        .map(file => file.replace('.tsx', ''))
        .sort();
    } catch {
      return [];
    }
  }

  /**
   * Check if UI component exists
   * @param {string} name - Component name (PascalCase)
   * @returns {boolean} Exists
   */
  static uiComponentExists(name) {
    // Convert PascalCase to kebab-case for file lookup (Field -> field, ButtonGroup -> button-group)
    const kebabName = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const componentPath = path.join(PATHS.UI, `${kebabName}.tsx`);
    return fs.existsSync(componentPath);
  }

  /**
   * Check if extended component exists
   * @param {string} fileName - File name (with or without .tsx)
   * @returns {boolean} Exists
   */
  static extendedComponentExists(fileName) {
    const name = fileName.endsWith('.tsx') ? fileName : `${fileName}.tsx`;
    const componentPath = path.join(PATHS.EXTENDED, name);
    return fs.existsSync(componentPath);
  }

  /**
   * Detect if component has variants
   * @param {string} filePath - Path to component file
   * @returns {boolean} Has variants
   */
  static hasVariants(filePath) {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return PATTERNS.VARIANT_INDICATORS.test(content);
    } catch {
      return false;
    }
  }
}

/**
 * File system handler
 */
class FileSystemHandler {
  /**
   * Ensure directory exists
   * @param {string} dirPath - Directory path
   * @throws {Error} If directory creation fails
   */
  static ensureDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) {
      try {
        fs.mkdirSync(dirPath, { recursive: true });
      } catch (error) {
        throw new Error(`${MESSAGES.ERROR_CREATE_DIR(dirPath)}: ${error.message}`);
      }
    }
  }

  /**
   * Write file safely
   * @param {string} filePath - File path
   * @param {string} content - File content
   * @throws {Error} If write fails
   */
  static writeFile(filePath, content) {
    try {
      fs.writeFileSync(filePath, content, "utf8");
    } catch (error) {
      throw new Error(`${MESSAGES.ERROR_WRITE_FILE(filePath)}: ${error.message}`);
    }
  }
}

/**
 * Template generator
 */
class TemplateGenerator {
  /**
   * Convert component name to PascalCase
   * @param {string} name - Component name (can be lowercase, kebab-case, etc.)
   * @returns {string} PascalCase name
   */
  static toPascalCase(name) {
    if (!name || typeof name !== 'string') {
      throw new Error('Invalid component name provided to toPascalCase');
    }
    // Handle kebab-case (button-group -> ButtonGroup)
    return name
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
  }

  /**
   * Generate lowercase component name
   * @param {string} name - Component name
   * @returns {string} Lowercase name
   */
  static toLowerCamelCase(name) {
    if (!name || typeof name !== 'string') {
      throw new Error('Invalid component name provided to toLowerCamelCase');
    }
    return name.charAt(0).toLowerCase() + name.slice(1);
  }

  /**
   * Sanitize string for safe usage in code
   * @param {string} str - String to sanitize
   * @returns {string} Sanitized string
   */
  static sanitize(str) {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  }

  /**
   * Generate file header comment
   * @param {string} baseName - Base component name
   * @param {string} displayName - Display component name
   * @returns {string} Header comment
   */
  static generateFileHeader(baseName, displayName) {
    const date = new Date().toISOString().split('T')[0];
    return `/**
 * @file ${displayName} Extended Component
 * @description Auto-generated extended component based on ${baseName}
 * @generated ${date}
 * @see {@link ../ui/${baseName}.tsx} for base component
 */
`;
  }

  /**
   * Generate extended component with variants
   * @param {string} baseName - Base component name (e.g., Button)
   * @param {string} displayName - Display name for extended component (e.g., ButtonAsync)
   * @returns {string} Component code
   */
  static generateVariantExtendedComponent(baseName, displayName) {
    const lowerBase = this.toLowerCamelCase(baseName);
    const lowerDisplay = this.toLowerCamelCase(displayName);
    const kebabBase = baseName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const header = this.generateFileHeader(baseName, displayName);
    
    return `${header}
"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {${baseName} as Base${baseName}, ${baseName.charAt(0).toLowerCase() + baseName.slice(1)}Variants as core${baseName}Variants} from "../ui/${kebabBase}";
import {createExtendedComponent, extractVariants, mergeVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";

// ============================================================================
// Variants
// ============================================================================

/**
 * Base variants inherited from the core ${baseName} component
 */
const base${displayName}Variants = core${baseName}Variants;

/**
 * Extended variants for additional customization
 * Add your custom variants here
 */
const extra${displayName}Variants = cva("", {
  variants: {},
  defaultVariants: {},
});

/**
 * Merged variants combining base and extended variants
 */
const ${lowerDisplay}Variants = mergeVariants(base${displayName}Variants, extra${displayName}Variants);
extractVariants(Base${baseName}, ${lowerDisplay}Variants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended ${displayName} component props
 * @interface
 */
export interface Extended${displayName}ExtraProps extends VariantProps<typeof ${lowerDisplay}Variants> {
  /** Error message to display below the component */
  error?: string;
  
  /** Additional props for future extensibility */
  [key: string]: unknown;
}

/**
 * Base props from the original ${baseName} component, excluding conflicting props
 */
type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof Base${baseName}>, keyof VariantProps<typeof ${lowerDisplay}Variants>>;

/**
 * Combined props for the ${displayName} component
 */
export type ${displayName}Props = BaseProps & Extended${displayName}ExtraProps;

// ============================================================================
// Component
// ============================================================================

/**
 * ${displayName} Component
 * 
 * @description
 * Enhanced version of the base ${baseName} component with additional variants and error handling.
 * This component extends the base component with custom variants while maintaining full compatibility.
 * 
 * @example
 * \`\`\`tsx
 * <${displayName} error="Something went wrong">
 *   Click me
 * </${displayName}>
 * \`\`\`
 * 
 * @see {@link ../ui/${kebabBase}.tsx} for base component documentation
 */
export const ${displayName} = createExtendedComponent<
  typeof Base${baseName},
  ${displayName}Props
>({
  baseComponent: Base${baseName},
  baseVariants: base${displayName}Variants,
  extraVariants: extra${displayName}Variants,
  mergedVariants: ${lowerDisplay}Variants,
  render: ({ error, className, ...props }, ref) => {
    const hasError = Boolean(error);
    
    return (
      <>
        <Base${baseName}
          ref={ref}
          data-error={hasError}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? "${lowerDisplay}-error" : undefined}
          className={cn(
            ${lowerDisplay}Variants(),
            hasError && "text-destructive",
            className
          )}
          {...props}
        />
        {hasError && (
          <p 
            id="${lowerDisplay}-error"
            className="text-destructive text-sm mt-1" 
            data-slot="${lowerDisplay}-error"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </>
    );
  },
});

// Set display name for debugging
${displayName}.displayName = "${displayName}";

// ============================================================================
// Exports
// ============================================================================

export { 
  base${displayName}Variants, 
  extra${displayName}Variants, 
  ${lowerDisplay}Variants 
};
`;
  }

  /**
   * Generate basic extended component
   * @param {string} baseName - Base component name (e.g., Button)
   * @param {string} displayName - Display name for extended component (e.g., ButtonAsync)
   * @returns {string} Component code
   */
  static generateBasicExtendedComponent(baseName, displayName) {
    const lowerDisplay = this.toLowerCamelCase(displayName);
    const kebabBase = baseName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const header = this.generateFileHeader(baseName, displayName);
    
    return `${header}
"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {${baseName} as Base${baseName}} from "../ui/${kebabBase}";
import {createExtendedComponent, extractVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";

// ============================================================================
// Variants
// ============================================================================

/**
 * Extended variants for the ${displayName} component
 * Add your custom variants here
 */
const ${lowerDisplay}Variants = cva("", {
  variants: {},
  defaultVariants: {},
});

extractVariants(Base${baseName}, ${lowerDisplay}Variants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended ${displayName} component props
 * @interface
 */
export interface Extended${displayName}ExtraProps extends VariantProps<typeof ${lowerDisplay}Variants> {
  /** Error message to display below the component */
  error?: string;
}

/**
 * Base props from the original ${baseName} component, excluding conflicting props
 */
type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof Base${baseName}>, keyof VariantProps<typeof ${lowerDisplay}Variants>>;

/**
 * Combined props for the ${displayName} component
 */
export type ${displayName}Props = BaseProps & Extended${displayName}ExtraProps;

// ============================================================================
// Component
// ============================================================================

/**
 * ${displayName} Component
 * 
 * @description
 * Enhanced version of the base ${baseName} component with variants and error handling.
 * 
 * @example
 * \`\`\`tsx
 * <${displayName} error="Something went wrong">
 *   Content
 * </${displayName}>
 * \`\`\`
 * 
 * @see {@link ../ui/${kebabBase}.tsx} for base component documentation
 */
export const ${displayName} = createExtendedComponent<
  typeof Base${baseName},
  ${displayName}Props
>({
  baseComponent: Base${baseName},
  mergedVariants: ${lowerDisplay}Variants,
  render: ({ error, className, ...props }, ref) => {
    const hasError = Boolean(error);
    
    return (
      <div className="w-full">
        <Base${baseName}
          ref={ref}
          data-error={hasError}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? "${lowerDisplay}-error" : undefined}
          className={cn(
            ${lowerDisplay}Variants(),
            hasError && "border-destructive",
            className
          )}
          {...props}
        />
        {hasError && (
          <p 
            id="${lowerDisplay}-error"
            className="text-destructive text-sm mt-1" 
            data-slot="${lowerDisplay}-error"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
});

// Set display name for debugging
${displayName}.displayName = "${displayName}";

// ============================================================================
// Exports
// ============================================================================

export { ${lowerDisplay}Variants };
`;
  }
}

/**
 * Main application logic
 */
class ComponentCreator {
  /**
   * @param {IOHandler} io - IO handler instance
   */
  constructor(io) {
    this.io = io;
  }

  /**
   * Display available UI components
   * @param {string[]} components - List of components
   */
  displayComponents(components) {
    this.io.info(`\n${MESSAGES.AVAILABLE_COMPONENTS}`);
    this.io.info(MESSAGES.SEPARATOR);
    components.forEach((comp, index) => {
      this.io.info(`  [${index + 1}] ${comp}`);
    });
    this.io.info(MESSAGES.SEPARATOR);
  }

  /**
   * Get component selection mode
   * @returns {Promise<string|null>} Mode ('1' or '2') or null
   */
  async getSelectionMode() {
    const choice = await this.io.ask(MESSAGES.PROMPT_CHOICE);
    const trimmed = choice.trim();
    
    if (trimmed !== '1' && trimmed !== '2') {
      this.io.error(MESSAGES.ERROR_INVALID_CHOICE);
      return null;
    }
    
    return trimmed;
  }

  /**
   * Select component from list
   * @returns {Promise<string|null>} Component name or null
   */
  async selectComponentFromList() {
    const components = ComponentValidator.getUIComponents();
    
    if (components.length === 0) {
      this.io.error(MESSAGES.ERROR_NO_COMPONENTS);
      return null;
    }

    this.displayComponents(components);
    
    const selection = await this.io.ask(MESSAGES.PROMPT_SELECT);
    const index = parseInt(selection.trim(), 10) - 1;
    
    if (isNaN(index) || index < 0 || index >= components.length) {
      this.io.error(MESSAGES.ERROR_INVALID_SELECTION);
      return null;
    }

    const selectedComponent = components[index];
    // Normalize to PascalCase (field -> Field, button-group -> ButtonGroup)
    const normalizedComponent = TemplateGenerator.toPascalCase(selectedComponent);
    this.io.success(MESSAGES.SELECTED_COMPONENT(normalizedComponent));
    return normalizedComponent;
  }

  /**
   * Get component name manually
   * @returns {Promise<string|null>} Component name or null
   */
  async getComponentNameManually() {
    const input = await this.io.ask(MESSAGES.PROMPT_NAME);
    const name = input.trim();

    if (!name) {
      return null;
    }

    // Normalize to PascalCase for validation
    const normalizedName = TemplateGenerator.toPascalCase(name);

    if (!ComponentValidator.isValidName(normalizedName)) {
      this.io.error(MESSAGES.ERROR_INVALID_NAME);
      return null;
    }

    if (!ComponentValidator.uiComponentExists(normalizedName)) {
      this.io.error(MESSAGES.ERROR_NOT_FOUND(normalizedName));
      return null;
    }

    return normalizedName;
  }

  /**
   * Get and validate component name
   * @returns {Promise<string|null>} Component name or null
   */
  async getComponentName() {
    const mode = await this.getSelectionMode();
    
    if (!mode) {
      return null;
    }

    if (mode === '1') {
      return await this.selectComponentFromList();
    } else {
      return await this.getComponentNameManually();
    }
  }

  /**
   * Get custom name for extended component
   * @param {string} baseName - Base component name
   * @returns {Promise<{fileName: string, displayName: string}|null>} Custom names or null
   */
  async getCustomName(baseName) {
    this.io.info(`\n${MESSAGES.PROMPT_CUSTOM_NAME_HINT}`);
    const customInput = await this.io.ask(MESSAGES.PROMPT_CUSTOM_NAME);
    const customName = customInput.trim();

    if (!customName) {
      // Default: just use the base name
      return {
        fileName: baseName,
        displayName: baseName
      };
    }

    // Validate custom name
    const validation = ComponentValidator.validateCustomName(customName);
    if (!validation.valid) {
      this.io.error(validation.error);
      return null;
    }

    // Create kebab-case file name: Button + async -> button-async
    const kebabCustom = customName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const kebabBase = baseName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const fileName = `${kebabBase}-${kebabCustom}`;
    
    // Create PascalCase display name: Button + async -> ButtonAsync
    const pascalCustom = customName.charAt(0).toUpperCase() + customName.slice(1);
    const displayName = `${baseName}${pascalCustom}`;

    // Show preview
    this.io.info(`\n${MESSAGES.INFO_FILE_NAME(fileName)}`);
    this.io.info(MESSAGES.INFO_COMPONENT_NAME(displayName));

    return { fileName, displayName };
  }

  /**
   * Check if should overwrite existing component
   * @param {string} fileName - File name to check
   * @returns {Promise<boolean>} Should overwrite
   */
  async shouldOverwrite(fileName) {
    if (!ComponentValidator.extendedComponentExists(fileName)) {
      return true;
    }

    const answer = await this.io.ask(MESSAGES.PROMPT_OVERWRITE(fileName));
    return answer.trim().toLowerCase() === "y";
  }

  /**
   * Create the extended component
   * @param {string} baseName - Base component name (e.g., Button)
   * @param {string} fileName - File name without extension (e.g., button-async)
   * @param {string} displayName - Display name for component (e.g., ButtonAsync)
   * @returns {Promise<void>}
   */
  async createComponent(baseName, fileName, displayName) {
    // Convert PascalCase to kebab-case for file lookup (Field -> field, ButtonGroup -> button-group)
    const kebabBaseName = baseName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const uiComponentPath = path.join(PATHS.UI, `${kebabBaseName}.tsx`);
    const extendedComponentPath = path.join(PATHS.EXTENDED, `${fileName}.tsx`);

    const hasVariants = ComponentValidator.hasVariants(uiComponentPath);
    const fileContent = hasVariants
      ? TemplateGenerator.generateVariantExtendedComponent(baseName, displayName)
      : TemplateGenerator.generateBasicExtendedComponent(baseName, displayName);

    FileSystemHandler.ensureDirectory(PATHS.EXTENDED);
    FileSystemHandler.writeFile(extendedComponentPath, fileContent);

    this.io.success(MESSAGES.SUCCESS(extendedComponentPath));
  }

  /**
   * Run the creator
   * @returns {Promise<void>}
   */
  async run() {
    try {
      this.io.info(MESSAGES.HEADER);
      this.io.info(MESSAGES.SEPARATOR);

      const baseName = await this.getComponentName();
      if (!baseName) {
        this.io.info(MESSAGES.ABORTED);
        return;
      }

      const customNameResult = await this.getCustomName(baseName);
      if (!customNameResult) {
        this.io.info(MESSAGES.ABORTED);
        return;
      }

      const { fileName, displayName } = customNameResult;

      const shouldOverwrite = await this.shouldOverwrite(fileName);
      if (!shouldOverwrite) {
        this.io.info(MESSAGES.ABORTED);
        return;
      }

      await this.createComponent(baseName, fileName, displayName);
    } catch (error) {
      this.io.error(`❌ Unexpected error: ${error.message}`);
      if (error.stack) {
        console.error(error.stack);
      }
      process.exit(1);
    } finally {
      this.io.close();
    }
  }
}

/**
 * Application entry point
 */
async function main() {
  const io = new IOHandler();
  const creator = new ComponentCreator(io);
  await creator.run();
}

// Execute
main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
