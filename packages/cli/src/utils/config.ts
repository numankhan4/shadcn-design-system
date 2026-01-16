import fs from 'fs-extra';
import path from 'path';

const CONFIG_FILE = 'c4.json';

export interface Config {
  style: string;
  rsc: boolean;
  tsx: boolean;
  tailwind: {
    config: string;
    css: string;
    baseColor: string;
    cssVariables: boolean;
    prefix: string;
  };
  aliases: {
    components: string;
    variants: string;  // Dedicated alias for C4 variants
    utils: string;
    ui: string;
    lib: string;
  };
}

const defaultConfig: Config = {
  style: 'new-york',
  rsc: true,
  tsx: true,
  tailwind: {
    config: 'tailwind.config.js',
    css: 'app/globals.css',
    baseColor: 'slate',
    cssVariables: true,
    prefix: '',
  },
  aliases: {
    components: '@/c4-variants',  // Keep for backward compatibility
    variants: '@/c4-variants',    // Dedicated alias for C4 variants
    utils: '@/lib/utils',
    ui: '@/components/ui',
    lib: '@/lib',
  },
};

export async function getConfig(): Promise<Config> {
  const configPath = path.join(process.cwd(), CONFIG_FILE);
  
  if (await fs.pathExists(configPath)) {
    const userConfig = await fs.readJson(configPath);
    const mergedConfig = { ...defaultConfig, ...userConfig };
    
    // Always ensure variants alias points to c4-variants
    mergedConfig.aliases = { 
      ...mergedConfig.aliases, 
      variants: '@/c4-variants' 
    };
    
    return mergedConfig;
  }
  
  // Try to read from components.json (shadcn compatibility)
  const shadcnConfigPath = path.join(process.cwd(), 'components.json');
  if (await fs.pathExists(shadcnConfigPath)) {
    const shadcnConfig = await fs.readJson(shadcnConfigPath);
    const mergedConfig = {
      ...defaultConfig,
      style: shadcnConfig.style || defaultConfig.style,
      rsc: shadcnConfig.rsc ?? defaultConfig.rsc,
      tsx: shadcnConfig.tsx ?? defaultConfig.tsx,
      tailwind: { ...defaultConfig.tailwind, ...shadcnConfig.tailwind },
      aliases: { ...defaultConfig.aliases, ...shadcnConfig.aliases },
    };
    
    // Always ensure variants alias points to c4-variants
    mergedConfig.aliases.variants = '@/c4-variants';
    
    return mergedConfig;
  }
  
  return defaultConfig;
}

export async function ensureConfig(): Promise<void> {
  const configPath = path.join(process.cwd(), CONFIG_FILE);
  const shadcnConfigPath = path.join(process.cwd(), 'components.json');
  
  // If neither config exists, create default
  if (!await fs.pathExists(configPath) && !await fs.pathExists(shadcnConfigPath)) {
    await fs.writeJson(configPath, defaultConfig, { spaces: 2 });
  }
}

export async function resolveAlias(aliasPath: string): Promise<string> {
  // Convert aliases like @/components to actual paths
  if (aliasPath.startsWith('@/')) {
    const relativePath = aliasPath.replace('@/', '');
    
    // Check for Next.js app directory structure first
    const appPath = path.join(process.cwd(), 'app', relativePath);
    if (await fs.pathExists(path.dirname(appPath))) {
      return appPath;
    }
    
    // Check for React src directory structure
    const srcPath = path.join(process.cwd(), 'src', relativePath);
    if (await fs.pathExists(path.dirname(srcPath))) {
      return srcPath;
    }
    
    // Default to src/ if neither exists (will be created)
    return srcPath;
  }
  
  if (aliasPath.startsWith('./') || aliasPath.startsWith('../')) {
    return path.resolve(process.cwd(), aliasPath);
  }
  
  // If it's already a relative path, join with cwd
  if (!path.isAbsolute(aliasPath)) {
    return path.join(process.cwd(), aliasPath);
  }
  
  return aliasPath;
}