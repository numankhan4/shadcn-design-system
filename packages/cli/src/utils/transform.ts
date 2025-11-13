import { Config } from './config.js';

export function transformImports(content: string, config: Config): string {
  let transformedContent = content;
  
  // Transform @c4/reactui imports (keep as-is for peer dependency)
  // These remain as @c4/reactui since it's a peer dependency
  
  // Transform @/lib/utils imports to user's configured utils path
  if (config.aliases.utils) {
    transformedContent = transformedContent.replace(
      /@\/lib\/utils/g,
      config.aliases.utils
    );
  }
  
  // Transform other @/ aliases
  transformedContent = transformedContent.replace(
    /@\/components/g,
    config.aliases.components
  );
  
  transformedContent = transformedContent.replace(
    /@\/lib/g,
    config.aliases.lib || '@/lib'
  );
  
  return transformedContent;
}