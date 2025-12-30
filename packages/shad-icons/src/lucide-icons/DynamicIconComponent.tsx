import { forwardRef, lazy, Suspense } from 'react';
import { LucideProps } from 'lucide-react'
import lucideIconsData from '../lucide-icons-data.json';



export type LucideIconName = string;

/**
 * Convert kebab-case to PascalCase for Lucide icon names
 * @param name Kebab-case icon name (e.g., "arrow-right")
 * @returns PascalCase icon name (e.g., "ArrowRight")
 */
const toPascalCase = (name: string): string => {
    return name
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join('');
};

const loadIcon = (name: string) =>
    lazy(() =>
        import("lucide-react").then((mod) => {
            const pascalName = toPascalCase(name);
            const IconComponent = (mod as any)[pascalName];
            
            if (!IconComponent) {
                console.warn(`Lucide icon "${pascalName}" (from "${name}") not found in lucide-react`);
                // Return a fallback circle-help icon
                return { default: (mod as any).CircleHelp ?? (() => null) };
            }
            
            return { default: IconComponent };
        })
    );

export function DynamicLazyIcon({ name, ...rest }: { name: string, [key: string]: any }) {
    const IconComponent = loadIcon(name);
    return (
        <Suspense fallback={null}>
            <IconComponent {...rest} />
        </Suspense>
    );
}

interface ShadIconProps extends LucideProps {
    name?: string;
}

export const ShadIconComponent = forwardRef<SVGSVGElement, ShadIconProps>(({
    name = "camera",
    size = 24,
    color = 'currentColor',
    strokeWidth = 2,
    absoluteStrokeWidth = false,
    className,
    ...rest
}, ref) => {
    const iconData = lucideIconsData.icons.find(icon => icon.name === name);

    if (iconData?.paths) {
        // Render custom SVG component from JSON data
        return (
            <svg
                ref={ref}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={className}
                {...rest}
            >
                {iconData.paths.map((pathData: string, index: number) => (
                    <path
                        key={index}
                        d={pathData}
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined}
                    />
                ))}
            </svg>
        );
    }

    // Fallback: Icon not found in JSON - try loading from lucide-react dynamically
    console.warn(`Icon "${name}" not found in lucide-icons-data.json, attempting dynamic load from lucide-react`);

    return (
        <DynamicLazyIcon
            name={name}
            size={size}
            color={color}
            strokeWidth={strokeWidth}
            className={className}
            absoluteStrokeWidth={absoluteStrokeWidth}
            ref={ref}
            {...rest} />
    );
});

ShadIconComponent.displayName = 'ShadIconComponent';