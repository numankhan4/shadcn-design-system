'use client';

import { useState, useMemo } from 'react';
import { Badge } from '@c4/reactui/components/ui/badge';
import { Button } from '@c4/reactui/components/ui/Button';

interface ChangelogItem {
  version: string;
  sections: Record<string, string[]>;
  packageName: string;
  icon: string;
}

const changelogData: ChangelogItem[] = [{"version":"2.0.1","sections":{"Patch Changes":["b9a47fa: Update React dependencies and standardize versions across monorepo","Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes","Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements","Optimize dependency versions across the monorepo for better compatibility","Security and performance fixes","Standardize React version to 19.2.1 across all packages","Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo","Align dependency versions for consistent behavior across development environments","Security and performance fixes","Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements"]},"packageName":"component-variants","icon":"🧩"},{"version":"2.0.1","sections":{"Patch Changes":["b9a47fa: Update React dependencies and standardize versions across monorepo","Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes","Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements","Optimize dependency versions across the monorepo for better compatibility","Security and performance fixes","Standardize React version to 19.2.1 across all packages","Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo","Align dependency versions for consistent behavior across development environments","Security and performance fixes","Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements"]},"packageName":"shad-icons","icon":"✨"},{"version":"2.0.0","sections":{"Major Changes":["5d7974b: Improve tree-shaking and bundle optimization across packages","Added ESM support with `\"type\": \"module\"` for better bundler compatibility","Added `\"sideEffects\": false` to enable proper tree-shaking","Migrated build scripts from CommonJS to ESM","Fixed missing package.json configuration","Improved icon bundling optimization","Added `\"sideEffects\": false` for tree-shaking support","Added proper `exports` field","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project"],"Patch Changes":["ef5ec16: Build improvements: Exclude test files from package distribution","Test files (_.test.ts, _.test.tsx, _.spec.ts, _.spec.tsx) are now excluded from the compiled output","Reduces package size by removing development-only files","No breaking changes or API modifications","Consumers no longer receive unnecessary test files in node_modules"]},"packageName":"component-variants","icon":"🧩"},{"version":"2.0.0","sections":{"Major Changes":["5d7974b: Improve tree-shaking and bundle optimization across packages","Added ESM support with `\"type\": \"module\"` for better bundler compatibility","Added `\"sideEffects\": false` to enable proper tree-shaking","Migrated build scripts from CommonJS to ESM","Fixed missing package.json configuration","Improved icon bundling optimization","Added `\"sideEffects\": false` for tree-shaking support","Added proper `exports` field","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project"],"Patch Changes":["13ab38e: Fix module resolution error by removing invalid lucide-react/dynamic import","Removed non-existent `lucide-react/dynamic` import that caused \"Module not found\" errors in published package","Implemented proper dynamic icon loading using React.lazy() and standard lucide-react imports","Added kebab-case to PascalCase conversion for icon names (e.g., \"arrow-right\" → \"ArrowRight\")","Added fallback to CircleHelp icon when requested icon is not found","Fixed ref forwarding in DynamicLazyIcon component","Improved error handling with helpful console warnings for debugging"]},"packageName":"shad-icons","icon":"✨"},{"version":"1.3.0","sections":{"Minor Changes":["**Moved dev dependencies to peer dependencies**: Several development dependencies have been converted to peer depende...","**Added missing dependency**: Added `@dnd-kit/modifiers` dependency that was previously missing, ensuring drag-and-dr...","**Test cases restructuring**: Updated test architecture for better organization and maintainability. Test cases are n...","**Story files optimization**: Large story files have been broken down into smaller, focused files to improve build pe...","Reduced bundle size through optimized peer dependency structure","Faster Storybook development and build times","Improved test organization and maintainability","Enhanced drag-and-drop component reliability"]},"packageName":"reactui","icon":"📦"},{"version":"1.2.3","sections":{"Patch Changes":["b9a47fa: Update React dependencies and standardize versions across monorepo","Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes","Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements","Optimize dependency versions across the monorepo for better compatibility","Security and performance fixes","Standardize React version to 19.2.1 across all packages","Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo","Align dependency versions for consistent behavior across development environments","Security and performance fixes","Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements"]},"packageName":"design-tokens","icon":"🎨"},{"version":"1.2.0","sections":{"Minor Changes":["5d7974b: Improve tree-shaking and bundle optimization across packages","Added ESM support with `\"type\": \"module\"` for better bundler compatibility","Added `\"sideEffects\": false` to enable proper tree-shaking","Migrated build scripts from CommonJS to ESM","Fixed missing package.json configuration","Improved icon bundling optimization","Added `\"sideEffects\": false` for tree-shaking support","Added proper `exports` field","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project"]},"packageName":"design-tokens","icon":"🎨"},{"version":"1.2.0","sections":{"Minor Changes":["642d1ab: ## Storybook Decoupled from ReactUI Package","Storybook stories moved from `packages/reactui/src/stories/` to `apps/storybook/stories/`","Component variants moved to `apps/storybook/components/variants/`","Theme customizer utilities extracted to `@c4/internal` package","Reduced bundle size for `@c4/reactui` package"],"Patch Changes":["ef5ec16: Build improvements: Exclude test files from package distribution","Test files (_.test.ts, _.test.tsx, _.spec.ts, _.spec.tsx) are now excluded from the compiled output","Reduces package size by removing development-only files","No breaking changes or API modifications","Consumers no longer receive unnecessary test files in node_modules","5d7974b: Improve tree-shaking and bundle optimization across packages","Added ESM support with `\"type\": \"module\"` for better bundler compatibility","Added `\"sideEffects\": false` to enable proper tree-shaking","Migrated build scripts from CommonJS to ESM","Fixed missing package.json configuration"]},"packageName":"reactui","icon":"📦"},{"version":"1.2.0","sections":{"Minor Changes":["4a6c14d: Add 1511 new Lucide icons to shad-icons library","Expanded icon library with 1511 additional Lucide icons","Enhanced icon coverage for comprehensive design system support","All new icons follow consistent naming conventions and export patterns","Added `ShadIconComponent` that supports both custom SVG icons from JSON and fallback to lucide-react DynamicIcon","Component checks `lucide-icons-data.json` first for custom icon paths","Falls back to lucide-react's DynamicIcon when icon not found in JSON","Supports all LucideProps including size, color, strokeWidth, and absoluteStrokeWidth","Properly typed with TypeScript and uses forwardRef for ref support"],"Patch Changes":["Updated dependencies","@c4/design-tokens@1.0.0"]},"packageName":"shad-icons","icon":"✨"},{"version":"1.1.0","sections":{"Minor Changes":["fa0242c: Developed a new component named CalendarPro/CalendarWithPresets, which extends the functionality of the Cale..."]},"packageName":"component-variants","icon":"🧩"},{"version":"1.1.0","sections":{"Minor Changes":["Add custom icon support for ThemeProvider components","`lightIcon` - Custom icon for light theme","`darkIcon` - Custom icon for dark theme","`highContrastIcon` - Custom icon for high contrast theme","`highContrastDarkIcon` - Custom icon for high contrast dark theme","`systemIcon` - Custom icon for system theme","`ThemeToggleButton` - Now accepts custom icon props","`ThemeSwitcher` - Forwards custom icon props to ThemeToggleButton"]},"packageName":"design-tokens","icon":"🎨"},{"version":"1.1.0","sections":{"Minor Changes":["fa0242c: Developed a new component named CalendarPro/CalendarWithPresets, which extends the functionality of the Cale...","d3ecd11: Add custom icon support for ThemeProvider components","`lightIcon` - Custom icon for light theme","`darkIcon` - Custom icon for dark theme","`highContrastIcon` - Custom icon for high contrast theme","`highContrastDarkIcon` - Custom icon for high contrast dark theme","`systemIcon` - Custom icon for system theme","`ThemeToggleButton` - Now accepts custom icon props","`ThemeSwitcher` - Forwards custom icon props to ThemeToggleButton"]},"packageName":"reactui","icon":"📦"},{"version":"1.1.0","sections":{"Minor Changes":["4a6c14d: Add 1511 new Lucide icons to shad-icons library","Expanded icon library with 1511 additional Lucide icons","Enhanced icon coverage for comprehensive design system support","All new icons follow consistent naming conventions and export patterns","10ee8e5: more than 1000 icons are added. The export pattern is updated for the icons without breaking changes.\""]},"packageName":"shad-icons","icon":"✨"},{"version":"1.0.1","sections":{"Patch Changes":["Updated dependencies [4a6c14d]","@c4/shad-icons@1.2.0","@c4/reactui@1.0.1"]},"packageName":"component-variants","icon":"🧩"},{"version":"1.0.1","sections":{"Patch Changes":["b9a47fa: Update React dependencies and standardize versions across monorepo","Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes","Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements","Optimize dependency versions across the monorepo for better compatibility","Security and performance fixes","Standardize React version to 19.2.1 across all packages","Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo","Align dependency versions for consistent behavior across development environments","Security and performance fixes","Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements"]},"packageName":"internal","icon":"📦"},{"version":"1.0.1","sections":{"Patch Changes":["Updated dependencies","Updated dependencies [4a6c14d]","@c4/design-tokens@1.0.0","@c4/shad-icons@1.2.0"]},"packageName":"reactui","icon":"📦"},{"version":"1.0.0","sections":{"Major Changes":["4120e7c: # 🏗️ Architectural Overhaul: Component Variants Separation","**Monolithic extension removed:** Extended shadcn components are no longer bundled in `@c4/reactui`.","**All extended/variant components moved to `@c4/component-variants`.**","**New `@c4/component-variants` package:**","Contains only extended components not available in shadcn by default (e.g., Password Input with strength meter, Toggl...","CLI-driven installation: Users can install only the components they need, keeping bundle size minimal.","Follows shadcn principles: Atomic, composable, and installable individually.","**Streamlined `@c4/reactui` package:**","Contains only shadcn default components and custom scratch-built components (e.g., Color Picker, Phone Input).","No extended/variant components bundled by default."],"Minor Changes":["459971a: feat(variants): add ComboboxPro with advanced multi-select features","Badge-based display of selected items","Configurable max count display (remaining items shown as \"+N more\")","Individual badge removal with X button","Clear all functionality","\"Select All\" option with visual checkbox","Display avatar images with selected items","Icon component support","Custom avatar/icon per option","Automatic fallback handling"],"Patch Changes":["Updated dependencies [459971a]","Updated dependencies [db61b0f]","Updated dependencies [4a6c14d]","Updated dependencies [25eec4b]","Updated dependencies [18a35b0]","Updated dependencies [4120e7c]","Updated dependencies [4120e7c]","Updated dependencies [f0caea3]","Updated dependencies [4a6c14d]","Updated dependencies [10ee8e5]"]},"packageName":"component-variants","icon":"🧩"},{"version":"1.0.0","sections":{"Major Changes":["Add 1511 new Lucide icons to shad-icons library","New tokens are defined for accessibility and AAA color compliance","Updated color values against some colors.","Some colors variables are renamed.","light, dark,high-contrast, and high-contrast-dark themes are updated with new color values.","sidebar color variables are updated and fixed."]},"packageName":"design-tokens","icon":"🎨"},{"version":"1.0.0","sections":{"Patch Changes":["Updated dependencies [ef5ec16]","Updated dependencies [13ab38e]","Updated dependencies [642d1ab]","Updated dependencies [5d7974b]","@c4/reactui@1.2.0","@c4/shad-icons@2.0.0","@c4/design-tokens@1.2.0"]},"packageName":"internal","icon":"📦"},{"version":"1.0.0","sections":{"Major Changes":["4120e7c: # 🏗️ Architectural Overhaul: Component Variants Separation","**Monolithic extension removed:** Extended shadcn components are no longer bundled in `@c4/reactui`.","**All extended/variant components moved to `@c4/component-variants`.**","**New `@c4/component-variants` package:**","Contains only extended components not available in shadcn by default (e.g., Password Input with strength meter, Toggl...","CLI-driven installation: Users can install only the components they need, keeping bundle size minimal.","Follows shadcn principles: Atomic, composable, and installable individually.","**Streamlined `@c4/reactui` package:**","Contains only shadcn default components and custom scratch-built components (e.g., Color Picker, Phone Input).","No extended/variant components bundled by default."],"Minor Changes":["459971a: feat(variants): add ComboboxPro with advanced multi-select features","Badge-based display of selected items","Configurable max count display (remaining items shown as \"+N more\")","Individual badge removal with X button","Clear all functionality","\"Select All\" option with visual checkbox","Display avatar images with selected items","Icon component support","Custom avatar/icon per option","Automatic fallback handling"],"Patch Changes":["Updated dependencies [4a6c14d]","Updated dependencies [10ee8e5]","@c4/shad-icons@1.1.0"]},"packageName":"reactui","icon":"📦"},{"version":"0.2.0","sections":{"Minor Changes":["Added PhoneNumberInput component with international phone number support","Searchable country selector with flag icons and E.164 validation","Real-time error handling with support for multiple phone formats","Full TypeScript support with type-safe definitions","WCAG 2.1 AA accessibility with keyboard navigation and screen reader support","Form validation system integration","Design token updates for component styling","Enhanced Storybook with component refinements, Welcome page redesign, and design foundation documentation","Fixed component story variations and visual inconsistencies across interactive states","Redesigned Welcome page with improved navigation, tabs, and button styling for better UX"]},"packageName":"reactui","icon":"📦"},{"version":"0.1.1","sections":{"Patch Changes":["5d7974b: Improve tree-shaking and bundle optimization across packages","Added ESM support with `\"type\": \"module\"` for better bundler compatibility","Added `\"sideEffects\": false` to enable proper tree-shaking","Migrated build scripts from CommonJS to ESM","Fixed missing package.json configuration","Improved icon bundling optimization","Added `\"sideEffects\": false` for tree-shaking support","Added proper `exports` field","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project","**BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project"]},"packageName":"cli","icon":"📦"},{"version":"0.1.0","sections":{"🎯 Design System Features":["Tailwind CSS v4 integration","Theme tokens that are align with Figma exported json and tailwind variables.","Multiple brand theme support","Type-safe with full TypeScript definitions","Multi-theme support with system, light, dark, high contrast, high-contrast dark variants","CSS Custom Properties for runtime theme switching","Theme components: ThemeProvider, ThemeSwitcher, ThemeSelect, ThemeToggleButton","React hook: useIsDarkMode, useIsLightMode, useIsHighContrast, useSystemTheme, useThemeClass, useThemeMounted","Automatic localStorage persistence","Figma exported colors tokens updated."]},"packageName":"design-tokens","icon":"🎨"},{"version":"0.1.0","sections":{"Major Changes":["7c4fdc4: # 🎉 First Beta Release - C4 Design System v0.1.0"],"📦 Core Packages":["**@c4/reactui** - Complete React component library with 30+ production-ready components","**@c4/design-tokens** - Design tokens system with multi-platform support (CSS, SCSS, JS, TypeScript)","**@c4/shad-icons** - Icon library forked from lucide with 380+ custom icons and 5000+ lucide icons"],"🎨 Component Library":["Typography","Colors","icons","Alerts","Alert Dialog","Input","Avatar, Avatar Group","Accordions","Dropdown Menu","Checkboxes"],"♿ Accessibility Features":["50+ automated accessibility rules via axe-core","Level A (18 rules) - Basic accessibility","Level AA (22 rules) - Industry standard compliance","Level AAA (25 rules) - Enhanced accessibility","Automatic checking in Storybook with real-time feedback","Enhanced contrast: 7:1 ratio for text","Target size compliance: 24x24px minimum for interactive elements"],"🧪 Testing Infrastructure":["Playwright integration for automated visual testing","46 baseline snapshots covering all component variants","Automatic diff generation with side-by-side comparison","Customizable thresholds (0.01% default)","CI/CD ready with automated workflow","Automated WCAG checking in Storybook","Real-time violation reporting","Fix suggestions with code examples"],"📚 Documentation":["Complete component documentation with interactive examples","Live code editing with Controls addon","Props documentation with TypeScript types","Usage guidelines and best practices","Accessibility tab with real-time checking","Responsive viewport testing","Testing Guide - Comprehensive testing workflow documentation","Theming Guide - Theme customization and creation","Maintenance Guide - Component maintenance best practices","Getting Started Guide - Quick setup and usage"],"🏗️ Infrastructure":["Turborepo for build orchestration","PNPM workspaces for dependency management","TypeScript across all packages","Changesets for version management","Linked packages with automatic version coordination","Full TypeScript support","Tree-shakeable ESM exports","CSS-in-JS free (Tailwind CSS utility-first)","SSR compatible (Next.js and other SSR frameworks)","Hot reload with watch mode"],"What's Stable":["✅ Core component APIs","✅ Design token structure","✅ Theme system","✅ Accessibility compliance","✅ Visual regression testing"],"What May Change":["⚠️ Additional component variants may be added","⚠️ Token naming conventions may be refined","⚠️ Extended component APIs may evolve","Built on [shadcn/ui](https://ui.shadcn.com/) components","Icons forked from [Lucide](https://lucide.dev/icons/)","Accessibility powered by [axe-core](https://github.com/dequelabs/axe-core)","Visual testing with [Playwright](https://playwright.dev/)"],"📝 Note on Versioning":["**Major (1.0.0)** - Breaking changes","**Minor (0.1.0)** - New features, backwards compatible","**Patch (0.1.1)** - Bug fixes, backwards compatible"]},"packageName":"reactui","icon":"📦"},{"version":"0.1.0","sections":{"🎯 Shad icons":["Integrated Lucide icon set for full shadcn/ui component compatibility","Extended with 380+ custom SVG icons for C4 brand and product needs","Automatic fallback to Lucide icons when custom SVG is not provided","Unified icon API for React components and Figma exports","Optimized for tree-shaking and minimal bundle size","Supports theming, color inheritance, and accessibility best practices"]},"packageName":"shad-icons","icon":"✨"}];
const packages = ["component-variants","shad-icons","reactui","design-tokens","internal","cli"];
const packageIcons: Record<string, string> = {"reactui":"📦","design-tokens":"🎨","shad-icons":"✨","icons":"🎭","component-variants":"🧩"};

export const ChangelogViewer = () => {
  const [selectedPackage, setSelectedPackage] = useState<string>('all');
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [showAllVersions, setShowAllVersions] = useState(false);

  // Filter and limit versions
  const filteredData = useMemo(() => {
    let data = selectedPackage === 'all' 
      ? changelogData 
      : changelogData.filter(item => item.packageName === selectedPackage);
    
    // Show only first 5 versions unless expanded
    return showAllVersions ? data : data.slice(0, 5);
  }, [selectedPackage, showAllVersions]);

  const totalVersions = selectedPackage === 'all' 
    ? changelogData.length 
    : changelogData.filter(item => item.packageName === selectedPackage).length;

  const toggleCard = (idx: number) => {
    setExpandedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getSectionColors = (title: string): string => {
    const colorMap: Record<string, string> = {
      'Major': 'bg-[var(--opacity-destructive-10)] text-destructive border-destructive/30',
      'Minor': 'bg-[var(--opacity-info-10)] text-info border-info/30',
      'Patch': 'bg-muted text-muted-foreground border-muted-foreground/30',
      'Features': 'bg-[var(--opacity-success-10)] text-success border-success/30',
      'Fixed': 'bg-[var(--opacity-warning-10)] text-warning border-warning/30',
    };
    for (const [key, color] of Object.entries(colorMap)) {
      if (title.includes(key)) return color;
    }
    return 'bg-accent text-accent-foreground border-border';
  };

  const getVersionBadgeColor = (version: string): "default" | "secondary" | "destructive" | "outline" => {
    if (version.startsWith('1.') || version.startsWith('2.')) return 'default';
    if (version.startsWith('0.')) return 'secondary';
    return 'outline';
  };

  return (
    <div className="sb-unstyled min-h-screen bg-background py-8 px-4">
      <div className="sb-unstyled max-w-4xl mx-auto">
        {/* Header */}
        <div className="sb-unstyled mb-8">
          <h1 className="sb-unstyled text-3xl font-bold text-foreground mb-2">Changelog</h1>
          <p className="sb-unstyled text-muted-foreground">Track updates across C4 Design System packages</p>
        </div>

        {/* Package Filter */}
        <div className="sb-unstyled flex flex-wrap gap-2 mb-6 p-3 bg-muted/30 rounded-lg border border-border">
          <Button
            variant={selectedPackage === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => { setSelectedPackage('all'); setShowAllVersions(false); }}
            className="sb-unstyled text-xs"
          >
            All Packages
          </Button>
          {packages.map(pkg => (
            <Button
              key={pkg}
              variant={selectedPackage === pkg ? 'default' : 'ghost'}
              size="sm"
              onClick={() => { setSelectedPackage(pkg); setShowAllVersions(false); }}
              className="sb-unstyled text-xs"
            >
              {packageIcons[pkg] || '📦'} {pkg}
            </Button>
          ))}
        </div>

        {/* Timeline */}
        <div className="sb-unstyled relative">
          {/* Timeline line */}
          <div className="sb-unstyled absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

          {/* Version cards */}
          <div className="sb-unstyled space-y-4">
            {filteredData.map((item, idx) => {
              const isExpanded = expandedCards[idx] ?? idx < 2; // Auto-expand first 2
              const sectionEntries = Object.entries(item.sections);
              
              return (
                <div key={idx} className="sb-unstyled relative pl-10">
                  {/* Timeline dot */}
                  <div className="sb-unstyled absolute left-2.5 top-4 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                  
                  {/* Card */}
                  <div className="sb-unstyled bg-card border border-border rounded-lg overflow-hidden shadow-sm">
                    {/* Card header - always visible */}
                    <button
                      onClick={() => toggleCard(idx)}
                      className="sb-unstyled w-full px-4 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors cursor-pointer"
                    >
                      <div className="sb-unstyled flex items-center gap-3">
                        <span className="sb-unstyled text-lg">{item.icon}</span>
                        <span className="sb-unstyled font-semibold text-foreground">{item.packageName}</span>
                        <Badge variant={getVersionBadgeColor(item.version)} className="sb-unstyled text-xs">
                          v{item.version}
                        </Badge>
                        {idx === 0 && selectedPackage === 'all' && (
                          <Badge variant="outline" className="sb-unstyled text-xs bg-success/10 text-success border-success/30">
                            Latest
                          </Badge>
                        )}
                      </div>
                      <span className="sb-unstyled text-muted-foreground text-sm">
                        {isExpanded ? '▼' : '▶'} {sectionEntries.length} section{sectionEntries.length !== 1 ? 's' : ''}
                      </span>
                    </button>

                    {/* Card content - collapsible */}
                    {isExpanded && (
                      <div className="sb-unstyled px-4 pb-4 space-y-3 border-t border-border pt-3">
                        {sectionEntries.map(([sectionTitle, items]) => {
                          const colorClass = getSectionColors(sectionTitle);
                          const sectionKey = `${idx}-${sectionTitle}`;
                          const isSecExpanded = expandedSections[sectionKey];
                          const displayItems = isSecExpanded ? items : items.slice(0, 3);
                          const remaining = items.length - 3;
                          
                          return (
                            <div key={sectionTitle} className={'sb-unstyled rounded-md p-3 border ' + colorClass}>
                              <div className="sb-unstyled flex items-center justify-between mb-2">
                                <span className="sb-unstyled text-xs font-bold uppercase tracking-wide">{sectionTitle}</span>
                                <span className="sb-unstyled text-xs opacity-70">{items.length} item{items.length !== 1 ? 's' : ''}</span>
                              </div>
                              <ul className="sb-unstyled space-y-1.5">
                                {displayItems.map((changeItem, i) => (
                                  <li key={i} className="sb-unstyled text-xs flex gap-2 leading-relaxed">
                                    <span className="sb-unstyled opacity-50">•</span>
                                    <span className="sb-unstyled">{changeItem}</span>
                                  </li>
                                ))}
                              </ul>
                              {remaining > 0 && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); toggleSection(sectionKey); }}
                                  className="sb-unstyled text-xs font-medium mt-2 opacity-70 hover:opacity-100 cursor-pointer underline"
                                >
                                  {isSecExpanded ? '▲ Show less' : `▼ Show ${remaining} more`}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load more button */}
          {!showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllVersions(true)}
                className="sb-unstyled"
              >
                Show {totalVersions - 5} more versions
              </Button>
            </div>
          )}
          
          {showAllVersions && totalVersions > 5 && (
            <div className="sb-unstyled mt-6 text-center pl-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAllVersions(false)}
                className="sb-unstyled"
              >
                ▲ Collapse
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
