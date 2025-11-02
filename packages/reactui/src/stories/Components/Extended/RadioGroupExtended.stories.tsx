import type {Meta, StoryObj} from '@storybook/react';
import * as React from 'react';
import {ExtendedRadioGroup, ExtendedRadioGroupItem} from '../../../components/extended/radio-group-extended';
import {Label} from '../../../components/ui/label';

// ============================================================================
// Meta Configuration
// ============================================================================

interface RadioGroupExtendedPlaygroundProps {
  orientation: 'vertical' | 'horizontal';
  disabled: boolean;
  size: 'sm' | 'md' | 'lg';
  showLabels: boolean;
  defaultValue: string;
}

const meta: Meta<RadioGroupExtendedPlaygroundProps> = {
  title: 'Components/Extended/RadioGroup',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extended RadioGroup component with size variants. Built on top of the base RadioGroup with additional customization options.'
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: {type: 'select'},
      options: ['vertical', 'horizontal'],
      description: 'Layout direction for radio group items',
      name: 'Orientation',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the entire radio group',
      name: 'Disabled',
    },
    size: {
      control: {type: 'select'},
      options: ['sm', 'md', 'lg'],
      description: 'Size of the radio buttons and indicators',
      name: 'Size',
    },
    showLabels: {
      control: 'boolean',
      description: 'Show labels for each option',
      name: 'Show Labels',
    },
    defaultValue: {
      control: {type: 'select'},
      options: ['option-1', 'option-2', 'option-3', 'none'],
      description: 'Default selected value',
      name: 'Default Value',
    },
  },
  args: {
    orientation: 'vertical',
    disabled: false,
    size: 'md',
    showLabels: true,
    defaultValue: 'option-1',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Stories
// ============================================================================

/**
 * Interactive playground to test all RadioGroup variants and props
 */
export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.defaultValue === 'none' ? undefined : args.defaultValue);

    React.useEffect(() => {
      setValue(args.defaultValue === 'none' ? undefined : args.defaultValue);
    }, [args.defaultValue]);

    const getOrientationClasses = () => {
      return args.orientation === 'horizontal' ? 'flex flex-row gap-6' : 'grid gap-3';
    };

    const options = [
      {value: 'option-1', label: 'Option One'},
      {value: 'option-2', label: 'Option Two'},
      {value: 'option-3', label: 'Option Three'},
    ];

    return (
      <div className='w-96 space-y-4'>
        <div className='space-y-2'>
          <Label className='text-sm font-medium'>Extended Radio Group</Label>
          <p className='text-muted-foreground text-xs'>
            Select one option from the list below
          </p>
        </div>

        <ExtendedRadioGroup
          value={value}
          onValueChange={setValue}
          disabled={args.disabled}
          className={getOrientationClasses()}
        >
          {options.map((option) => (
            <div key={option.value} className='flex items-center space-x-2'>
              <ExtendedRadioGroupItem value={option.value} id={option.value} size={args.size} />
              {args.showLabels && <Label htmlFor={option.value}>{option.label}</Label>}
            </div>
          ))}
        </ExtendedRadioGroup>

        <div className='text-muted-foreground text-xs'>
          Selected: {value || 'None'}
        </div>
      </div>
    );
  },
};

/**
 * Default radio group with medium size
 */
export const Default: Story = {
  render: () => (
    <ExtendedRadioGroup defaultValue='option-one'>
      <div className='flex items-center space-x-2'>
        <ExtendedRadioGroupItem value='option-one' id='ext-option-one' size='md' />
        <Label htmlFor='ext-option-one'>Option One</Label>
      </div>
      <div className='flex items-center space-x-2'>
        <ExtendedRadioGroupItem value='option-two' id='ext-option-two' size='md' />
        <Label htmlFor='ext-option-two'>Option Two</Label>
      </div>
      <div className='flex items-center space-x-2'>
        <ExtendedRadioGroupItem value='option-three' id='ext-option-three' size='md' />
        <Label htmlFor='ext-option-three'>Option Three</Label>
      </div>
    </ExtendedRadioGroup>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Default radio group with medium size.'
      }
    }
  }
};

/**
 * Different sizes showcase
 */
export const Sizes: Story = {
  render: () => (
    <div className='space-y-8'>
      <div className='space-y-3'>
        <Label className='text-sm font-medium'>Small Size</Label>
        <ExtendedRadioGroup defaultValue='small-one'>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='small-one' id='ext-small-one' size='sm' />
            <Label htmlFor='ext-small-one' className='text-sm'>Small Option One</Label>
          </div>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='small-two' id='ext-small-two' size='sm' />
            <Label htmlFor='ext-small-two' className='text-sm'>Small Option Two</Label>
          </div>
        </ExtendedRadioGroup>
      </div>

      <div className='space-y-3'>
        <Label className='text-sm font-medium'>Medium Size (Default)</Label>
        <ExtendedRadioGroup defaultValue='medium-one'>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='medium-one' id='ext-medium-one' size='md' />
            <Label htmlFor='ext-medium-one'>Medium Option One</Label>
          </div>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='medium-two' id='ext-medium-two' size='md' />
            <Label htmlFor='ext-medium-two'>Medium Option Two</Label>
          </div>
        </ExtendedRadioGroup>
      </div>

      <div className='space-y-3'>
        <Label className='text-sm font-medium'>Large Size</Label>
        <ExtendedRadioGroup defaultValue='large-one'>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='large-one' id='ext-large-one' size='lg' />
            <Label htmlFor='ext-large-one' className='text-lg'>Large Option One</Label>
          </div>
          <div className='flex items-center space-x-2'>
            <ExtendedRadioGroupItem value='large-two' id='ext-large-two' size='lg' />
            <Label htmlFor='ext-large-two' className='text-lg'>Large Option Two</Label>
          </div>
        </ExtendedRadioGroup>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Radio groups in different sizes (sm, md, lg) with corresponding label sizes.'
      }
    }
  }
};
