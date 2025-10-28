'use client';
import { RadioGroup, RadioGroupItem } from '@c4/reactui';

interface Option {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface InteractiveRadioGroupProps {
  options: Option[];
  defaultValue: string;
  orientation?: 'vertical' | 'horizontal';
}

export const InteractiveRadioGroup = ({
  options,
  defaultValue,
  orientation = 'vertical'
}: InteractiveRadioGroupProps) => (
  <RadioGroup defaultValue={defaultValue} orientation={orientation}>
    {options.map((opt) => (
      <RadioGroupItem
        key={opt.value}
        value={opt.value}
        id={opt.value}
        disabled={opt.disabled}
      />
    ))}
  </RadioGroup>
);