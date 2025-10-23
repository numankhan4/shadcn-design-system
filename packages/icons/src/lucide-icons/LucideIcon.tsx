import React from "react";
import { icons } from ".";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  color?: string;
  size?: string | number;
  absoluteStrokeWidth?: boolean;
  name: keyof typeof icons;
}

export const C4Icon = ({ name, ...props }: IconProps): React.ReactElement | null => {
  const IconComponent = icons[name] as React.FC<React.SVGProps<SVGSVGElement>>;
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  return <IconComponent {...props} />;
};
