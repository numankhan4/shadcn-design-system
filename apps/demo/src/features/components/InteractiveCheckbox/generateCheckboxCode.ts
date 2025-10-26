interface GenerateCheckboxCodeProps {
  checked?: boolean | 'indeterminate';
  disabled?: boolean;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'destructive' | 'outline';
  labelText?: string;
  showLabel?: boolean;
  labelPosition?: 'left' | 'right' | 'top' | 'bottom';
  description?: string;
  showDescription?: boolean;
}

export function generateCheckboxCode({
  checked = false,
  disabled = false,
  required = false,
  size = 'md',
  variant = 'default',
  labelText = 'Checkbox label',
  showLabel = true,
  labelPosition = 'right',
  description = 'This is a checkbox description',
  showDescription = false
}: GenerateCheckboxCodeProps = {}): string {
  const imports = `import { Checkbox, Label } from '@c4/reactui';`;

  // Build checkbox props
  const checkboxProps: string[] = [];
  
  if (checked === 'indeterminate') {
    checkboxProps.push(`checked="indeterminate"`);
  } else if (checked === true) {
    checkboxProps.push(`defaultChecked={true}`);
  }
  
  if (disabled) {
    checkboxProps.push(`disabled={${disabled}}`);
  }
  
  if (required) {
    checkboxProps.push(`required={${required}}`);
  }

  // Add size classes
  if (size !== 'md') {
    const sizeClass = size === 'sm' ? 'h-3 w-3' : 'h-5 w-5';
    checkboxProps.push(`className="${sizeClass}"`);
  }

  // Add variant classes
  if (variant !== 'default') {
    let variantClass = '';
    switch (variant) {
      case 'destructive':
        variantClass = 'border-destructive data-[state=checked]:bg-destructive data-[state=checked]:border-destructive';
        break;
      case 'outline':
        variantClass = 'border-2';
        break;
    }
    if (variantClass) {
      const existingClassName = checkboxProps.find(prop => prop.startsWith('className='));
      if (existingClassName) {
        const index = checkboxProps.indexOf(existingClassName);
        checkboxProps[index] = existingClassName.replace('"', ` ${variantClass}"`);
      } else {
        checkboxProps.push(`className="${variantClass}"`);
      }
    }
  }

  const checkboxPropsString = checkboxProps.length > 0 ? `\n      ${checkboxProps.join('\n      ')}` : '';

  if (!showLabel) {
    return `${imports}

export function CheckboxExample() {
  return (
    <Checkbox${checkboxPropsString}
    />
  );
}`;
  }

  // Build label size class
  const labelSizeClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-base' : 'text-sm';
  const descriptionSizeClass = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-sm' : 'text-xs';

  let component = '';
  
  switch (labelPosition) {
    case 'left':
      component = `<div className="flex items-center space-x-2">
      <Label htmlFor="checkbox" className="${labelSizeClass}">
        ${labelText}
      </Label>
      <Checkbox id="checkbox"${checkboxPropsString}
      />
    </div>`;
      break;
    case 'top':
      component = `<div className="space-y-2">
      <Label htmlFor="checkbox" className="${labelSizeClass}">
        ${labelText}
      </Label>
      <Checkbox id="checkbox"${checkboxPropsString}
      />
      ${showDescription ? `<p className="${descriptionSizeClass} text-muted-foreground">\n        ${description}\n      </p>` : ''}
    </div>`;
      break;
    case 'bottom':
      component = `<div className="space-y-2">
      <Checkbox id="checkbox"${checkboxPropsString}
      />
      <Label htmlFor="checkbox" className="${labelSizeClass}">
        ${labelText}
      </Label>
      ${showDescription ? `<p className="${descriptionSizeClass} text-muted-foreground">\n        ${description}\n      </p>` : ''}
    </div>`;
      break;
    default: // right
      component = `<div className="space-y-1">
      <div className="flex items-center space-x-2">
        <Checkbox id="checkbox"${checkboxPropsString}
        />
        <Label htmlFor="checkbox" className="${labelSizeClass}">
          ${labelText}
        </Label>
      </div>
      ${showDescription ? `<p className="${descriptionSizeClass} text-muted-foreground">\n        ${description}\n      </p>` : ''}
    </div>`;
  }

  return `${imports}

export function CheckboxExample() {
  return (
    ${component}
  );
}`;
}