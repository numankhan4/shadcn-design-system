import React, { useState } from 'react';
import { Checkbox, Label } from '@c4/reactui';

interface InteractiveCheckboxProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveCheckbox({
  propValues = {},
  childrenText = ''
}: InteractiveCheckboxProps) {
  const [checkedState, setCheckedState] = useState<boolean | 'indeterminate'>(
    propValues.checked !== undefined ? propValues.checked : false
  );

  const disabled = propValues.disabled || false;
  const required = propValues.required || false;
  const size = propValues.size || 'md';
  const variant = propValues.variant || 'default';
  const labelText = propValues.labelText || 'Checkbox label';
  const showLabel = propValues.showLabel !== undefined ? propValues.showLabel : true;
  const labelPosition = propValues.labelPosition || 'right';
  const description = propValues.description || 'This is a checkbox description';
  const showDescription = propValues.showDescription || false;

  // Size classes
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-3 w-3';
      case 'lg':
        return 'h-5 w-5';
      default: // md
        return 'h-4 w-4';
    }
  };

  // Variant classes
  const getVariantClasses = () => {
    switch (variant) {
      case 'destructive':
        return 'border-destructive data-[state=checked]:bg-destructive data-[state=checked]:border-destructive';
      case 'outline':
        return 'border-2';
      default:
        return '';
    }
  };

  // Label size classes
  const getLabelSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'lg':
        return 'text-base';
      default:
        return 'text-sm';
    }
  };

  // Description size classes
  const getDescriptionSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs';
      case 'lg':
        return 'text-sm';
      default:
        return 'text-xs';
    }
  };

  const renderCheckboxWithLabel = () => {
    const checkbox = (
      <Checkbox
        checked={checkedState}
        onCheckedChange={setCheckedState}
        disabled={disabled}
        required={required}
        className={`${getSizeClasses()} ${getVariantClasses()}`}
        id="interactive-checkbox"
      />
    );

    if (!showLabel) {
      return checkbox;
    }

    const label = (
      <Label 
        htmlFor="interactive-checkbox" 
        className={`${getLabelSizeClasses()} ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
      >
        {labelText}
      </Label>
    );

    const descriptionElement = showDescription && (
      <p className={`${getDescriptionSizeClasses()} text-muted-foreground mt-1`}>
        {description}
      </p>
    );

    switch (labelPosition) {
      case 'left':
        return (
          <div className="flex items-center space-x-2">
            {label}
            {checkbox}
          </div>
        );
      case 'top':
        return (
          <div className="space-y-2">
            {label}
            {checkbox}
            {descriptionElement}
          </div>
        );
      case 'bottom':
        return (
          <div className="space-y-2">
            {checkbox}
            {label}
            {descriptionElement}
          </div>
        );
      default: // right
        return (
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              {checkbox}
              {label}
            </div>
            {descriptionElement}
          </div>
        );
    }
  };

  return (
    <div className="flex justify-center">
      <div className="space-y-4">
        {renderCheckboxWithLabel()}
        
        <div className="text-xs text-muted-foreground">
          Current state: {checkedState === 'indeterminate' ? 'indeterminate' : checkedState ? 'checked' : 'unchecked'}
        </div>
      </div>
    </div>
  );
}