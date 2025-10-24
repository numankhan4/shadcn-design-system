import { lucideIcons } from "./lucide-icons";
import { allLucideIcons } from "./generated-lucide-icons";
// Import Icon component from LucideIcon.tsx
import { C4Icon } from "./LucideIcon";
export type { IconProps } from "./LucideIcon";


// import all custom lucid icons component
import * as customLucideIconsComponent from "./customLucidIcon";


export const icons = {
  ...lucideIcons,
  ...allLucideIcons,
} as const;

type IconMap = typeof icons;

export type IconName = keyof IconMap;

export const getIcon = (name: IconName) => icons[name];

// C4Icon

export { C4Icon }

// All lucide and custom icons
export * from "lucide-react";
export { customLucideIconsComponent }