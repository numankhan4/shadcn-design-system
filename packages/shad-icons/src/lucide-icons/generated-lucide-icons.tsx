import { createLucideIcon } from "lucide-react";
import lucideIconsData from "../lucide-icons-data.json";

/**
 * Convert SVG path strings to Lucide IconNode format
 * @param paths Array of SVG path 'd' attribute strings
 * @returns IconNode array for createLucideIcon
 */
function pathsToIconNode(paths: string[]): any[] {
  return paths.map((pathData, index) => [
    "path",
    {
      d: pathData,
      key: `path-${index}`
    }
  ]);
}

/**
 * Convert kebab-case to PascalCase for component names
 * @param name Kebab-case icon name
 * @returns PascalCase component name
 */
function toPascalCase(name: string): string {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

// Generate all Lucide icons dynamically
const generatedIcons: Record<string, any> = {};

lucideIconsData.icons.forEach(iconData => {
  if (iconData.paths && iconData.paths.length > 0) {
    const componentName = toPascalCase(iconData.name);
    const iconNode = pathsToIconNode(iconData.paths);
    
    // Create the Lucide icon component
    const IconComponent = createLucideIcon(iconData.name, iconNode);
    
    // Set display name for debugging
    IconComponent.displayName = componentName;
    
    // Store in our generated icons object
    generatedIcons[componentName] = IconComponent;
  }
});

// Export all icons as a single object for easy access
export const allLucideIcons = generatedIcons;

// Export metadata
export const lucideIconsMetadata = {
  totalIcons: lucideIconsData.metadata.totalIcons,
  // generatedAt: lucideIconsData.metadata.generatedAt,
  source: lucideIconsData.metadata.source,
  availableIcons: Object.keys(generatedIcons)
};

// Default export for convenience
export default allLucideIcons;