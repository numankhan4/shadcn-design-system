import { forwardRef } from 'react';
import { DynamicIcon } from 'lucide-react/dynamic';
import type { IconName } from 'lucide-react/dynamic';
import { LucideProps } from 'lucide-react'
import lucideIconsData from '../lucide-icons-data.json';

interface ShadIconProps extends LucideProps {
    name?: IconName | string;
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

    // Fallback to DynamicIcon from lucide-react
    return (
        <DynamicIcon
            name={name as IconName}
            color={color}
            size={size}
            strokeWidth={strokeWidth}
            className={className}
            {...rest}
        />
    );
});

ShadIconComponent.displayName = 'ShadIconComponent';