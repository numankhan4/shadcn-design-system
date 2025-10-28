interface GenerateBadgeCodeProps {
  variant?: string;
  showIcon?: boolean;
  iconPosition?: string;
  isClickable?: boolean;
  isDismissible?: boolean;
  size?: string;
  shape?: string;
  text?: string;
}

export function generateBadgeCode({
  variant = 'default',
  showIcon = false,
  iconPosition = 'left',
  isClickable = false,
  isDismissible = false,
  size = 'default',
  shape = 'default',
  text = 'Badge'
}: GenerateBadgeCodeProps = {}): string {
  const imports = ['Badge'].concat(
    showIcon || isDismissible ? ['BadgeCheck', 'X'].filter(icon => 
      (showIcon && icon === 'BadgeCheck') || (isDismissible && icon === 'X')
    ) : []
  );

  const importsString = showIcon || isDismissible 
    ? `import { ${imports.join(', ')} } from '@c4/reactui';\nimport { ${showIcon ? 'BadgeCheck' : ''}${showIcon && isDismissible ? ', ' : ''}${isDismissible ? 'X' : ''} } from 'lucide-react';`
    : `import { Badge } from '@c4/reactui';`;

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5';
      case 'lg':
        return 'text-sm px-3 py-1';
      default:
        return '';
    }
  };

  const getShapeClasses = () => {
    switch (shape) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-sm';
      case 'rounded':
        return 'rounded-md';
      default:
        return '';
    }
  };

  const classNames = [
    getSizeClasses(),
    getShapeClasses(),
    isClickable ? 'cursor-pointer hover:opacity-80 transition-opacity' : '',
    isDismissible ? 'pr-1' : ''
  ].filter(Boolean);

  const classNameProp = classNames.length > 0 ? `\n        className="${classNames.join(' ')}"` : '';
  const variantProp = variant !== 'default' ? `variant="${variant}"` : '';
  const clickProp = isClickable ? '\n        onClick={() => alert(\'Badge clicked!\')}\n        role="button"' : '';

  const renderIconCode = () => {
    if (!showIcon) return '';
    const iconCode = '<BadgeCheck className="h-3 w-3" />';
    return iconPosition === 'right' 
      ? `<span className="ml-1">${iconCode}</span>`
      : `<span className="mr-1">${iconCode}</span>`;
  };

  const renderContentCode = () => {
    const icon = renderIconCode();
    
    if (iconPosition === 'right') {
      return `${text}${icon ? `\n          ${icon}` : ''}`;
    }
    
    return `${icon ? `${icon}\n          ` : ''}${text}`;
  };

  const dismissButton = isDismissible 
    ? `\n          <button\n            onClick={(e) => {\n              e.stopPropagation();\n              alert('Badge dismissed!');\n            }}\n            className="ml-1 hover:bg-black/10 rounded-full p-0.5"\n            aria-label="Dismiss"\n          >\n            <X className="h-2.5 w-2.5" />\n          </button>` 
    : '';

  const content = showIcon || isDismissible
    ? `\n        <span className="flex items-center">\n          ${renderContentCode()}${dismissButton}\n        </span>\n      `
    : `${text}`;

  const props = [variantProp, classNameProp, clickProp].filter(Boolean).join('');

  const component = `<Badge${props ? ` ${props.replace(/\n/g, '')}\n      ` : ''}${props && props.includes('\n') ? props : ''}>\n        ${content}</Badge>`;

  return `${importsString}

export function BadgeExample() {
  return (
    <div className="flex justify-center items-center gap-4 p-8">
      ${component}
    </div>
  );
}`;
}