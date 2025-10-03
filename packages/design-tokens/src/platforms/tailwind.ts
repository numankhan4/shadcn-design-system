import { colorTokens } from '../core/tokens.js';

/**
 * Generate Tailwind theme configuration from design tokens
 * 
 * This utility automatically uses all color tokens from the design system.
 * No duplication - directly imports from the single source of truth!
 */
export function getTailwindTheme() {
  // Automatically extract all color token keys - no manual maintenance needed!
  const tokenKeys = Object.keys(colorTokens);

  // Convert tokens to Tailwind CSS custom property format
  const colors = tokenKeys.reduce((acc, token) => {
    acc[token] = `hsl(var(--${token}) / <alpha-value>)`;
    return acc;
  }, {} as Record<string, string>);

  // Automatically generate shade variants for ALL tokens (including new ones!)
  // This creates classes like bg-BrandNewColor-100, bg-primary-500, etc.
  const shadeVariants: Record<string, string> = {};
  
  // Define which tokens should get shade variants (exclude foreground tokens)
  const mainColorTokens = tokenKeys.filter(token => 
    !token.includes('foreground') && 
    !token.includes('border') && 
    !token.includes('input') && 
    !token.includes('ring')
  );
  
  // Generate shade variants for each main color token
  mainColorTokens.forEach(token => {
    const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    shades.forEach(shade => {
      const alpha = shade / 1000; // Convert to alpha value (50 -> 0.05, 100 -> 0.1, etc.)
      shadeVariants[`${token}-${shade}`] = `hsl(var(--${token}) / ${alpha})`;
    });
  });

  return {
    colors: {
      ...colors,
      ...shadeVariants,
    },
    borderRadius: {
      lg: `calc(var(--radius) + 2px)`,
      md: `calc(var(--radius))`,
      sm: `calc(var(--radius) - 2px)`,
    },
    keyframes: {
      "accordion-down": {
        from: { height: "0" },
        to: { height: "var(--radix-accordion-content-height)" },
      },
      "accordion-up": {
        from: { height: "var(--radix-accordion-content-height)" },
        to: { height: "0" },
      },
    },
    animation: {
      "accordion-down": "accordion-down 0.2s ease-out",
      "accordion-up": "accordion-up 0.2s ease-out",
    },
  };
}