import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@c4/reactui/components/ui/select";
import { Label } from "@c4/reactui/components/ui/label";
import { Button } from "@c4/reactui/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@c4/reactui/components/ui/card";
import { Badge } from "@c4/reactui/components/ui/badge";
import {Select} from "@c4/reactui/components/ui/select";

interface SelectPlaygroundProps {
  placeholder: string;
  disabled: boolean;
  withLabel: boolean;
  labelText: string;
  required: boolean;
  defaultValue: string;
  position: 'item-aligned' | 'popper';
  align: 'start' | 'center' | 'end';
  size: 'sm' | 'default' | 'lg';
}

const meta: Meta<SelectPlaygroundProps> = {
  title: 'Components/Basic/Select',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays a list of options for the user to pick from—triggered by a button. Built on Radix UI with full keyboard navigation, typeahead search, and proper ARIA support.'
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Text shown when nothing is selected',
      name: 'Placeholder',
      defaultValue: 'Select an option...',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the select component',
      name: 'Disabled',
      defaultValue: false,
    },
    withLabel: {
      control: 'boolean',
      description: 'Show label with select',
      name: 'With Label',
      defaultValue: false,
    },
    labelText: {
      control: 'text',
      description: 'Label text content',
      name: 'Label Text',
      defaultValue: 'Select Label',
    },
    required: {
      control: 'boolean',
      description: 'Mark select as required',
      name: 'Required',
      defaultValue: false,
    },
    defaultValue: {
      control: { type: 'select' },
      options: ['option1', 'option2', 'option3'],
      mapping: {
        'None (empty)': '',
        'Option 1': 'option1',
        'Option 2': 'option2',
        'Option 3': 'option3',
      },
      description: 'Default selected value',
      name: 'Default Value',
      defaultValue: '',
    },
    position: {
      control: { type: 'select' },
      options: ['item-aligned', 'popper'],
      description: 'Content positioning strategy',
      name: 'Position',
      defaultValue: 'popper',
    },
    align: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Content alignment relative to trigger',
      name: 'Align',
      defaultValue: 'center',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg'],
      description: 'Size of the select trigger',
      name: 'Size',
      defaultValue: 'default',
    },
  },
  args: {
    placeholder: 'Select an option...',
    disabled: false,
    withLabel: false,
    labelText: 'Select Label',
    required: false,
    defaultValue: '',
    position: 'popper',
    align: 'center',
    size: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.defaultValue);
    const triggerRef = React.useRef<HTMLButtonElement>(null);

    React.useEffect(() => {
      setValue(args.defaultValue);
    }, [args.defaultValue]);

    const handleValueChange = (newValue: string) => {
      setValue(newValue);
      // Remove focus after selection
      setTimeout(() => {
        if (triggerRef.current) {
          triggerRef.current.blur();
        }
      }, 0);
    };

    return (
      <div className="w-80 space-y-4">
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Position: {args.position} | Align: {args.align} | Size: {args.size}</p>
          <p>States: {[
            args.disabled && 'disabled',
            args.required && 'required',
            value && 'has-value'
          ].filter(Boolean).join(', ') || 'normal'}</p>
        </div>

        <div className="space-y-2">
          {args.withLabel && (
            <Label htmlFor="playground-select" className="text-sm font-medium">
              {args.labelText}
              {args.required && <span className="text-destructive ml-1">*</span>}
            </Label>
          )}

          <Select
            value={value}
            onValueChange={handleValueChange}
            disabled={args.disabled}
            defaultValue={args.defaultValue}
          >
            <SelectTrigger ref={triggerRef} id="playground-select" className="w-full" size={args.size} aria-label="default">
              <SelectValue placeholder={args.placeholder} />
            </SelectTrigger>
            <SelectContent position={args.position} align={args.align}>
              <SelectItem value="option1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
              <SelectItem value="option2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
              <SelectItem value="option3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
              <SelectItem value="option4" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 4</SelectItem>
              <SelectItem value="option5" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 5</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {value && (
          <div className="text-xs text-muted-foreground">
            Selected Value: <span className="font-mono font-semibold text-foreground">{value}</span>
          </div>
        )} 
      </div>
    );
  },
};

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-full max-w-xs" aria-label="Select a fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Apple</SelectItem>
        <SelectItem value="banana" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Banana</SelectItem>
        <SelectItem value="orange" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Orange</SelectItem>
        <SelectItem value="grape" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Grape</SelectItem>
        <SelectItem value="mango" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Mango</SelectItem>
      </SelectContent>
    </Select>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default select component with basic fruit options.'
      }
    }
  }
};

export const States: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-sm">Normal</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select normal option">
            <SelectValue placeholder="Normal state" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="normal1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="normal2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
            <SelectItem value="normal3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Disabled</Label>
        <Select disabled>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select disabled option">
            <SelectValue placeholder="Disabled state" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="disabled1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="disabled2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">With Default Value</Label>
        <Select defaultValue="pre-selected">
          <SelectTrigger className="w-full max-w-xs" aria-label="Select with default value">
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pre-selected" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Pre-selected Option</SelectItem>
            <SelectItem value="other1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Other Option 1</SelectItem>
            <SelectItem value="other2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Other Option 2</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">With Disabled Items</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select with some disabled items">
            <SelectValue placeholder="Some disabled items" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="enabled1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Enabled Option 1</SelectItem>
            <SelectItem value="disabled-item" disabled className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Disabled Option</SelectItem>
            <SelectItem value="enabled2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Enabled Option 2</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Select components in different states: normal, disabled, with default value, and with disabled items.'
      }
    }
  }
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-xs font-medium mb-1">Extra Small Size</Label>
        <Select>
          <SelectTrigger className="w-72 !h-7 px-2.5 py-0.5 rounded-md text-xs" aria-label="Select extra small option">
            <SelectValue placeholder="Extra small select (h-7)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="xs1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-xs font-medium" >Extra Small Option 1</SelectItem>
            <SelectItem value="xs2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-xs font-medium" >Extra Small Option 2</SelectItem>
            <SelectItem value="xs3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-xs font-medium" >Extra Small Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Height: 28px • Font: 12px
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium mb-1">Small Size</Label>
        <Select>
          <SelectTrigger className="w-72 h-8 rounded-md text-sm" size="sm" aria-label="Select small option">
            <SelectValue placeholder="Small select (h-8)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sm1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Small Option 1</SelectItem>
            <SelectItem value="sm2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Small Option 2</SelectItem>
            <SelectItem value="sm3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Small Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Height: 32px • Font: 14px
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium mb-1">Default Size</Label>
        <Select>
          <SelectTrigger className="w-72 h-9 rounded-md text-sm" size="default" aria-label="Select default option">
            <SelectValue placeholder="Default select (h-9)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="def1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Default Option 1</SelectItem>
            <SelectItem value="def2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Default Option 2</SelectItem>
            <SelectItem value="def3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Default Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Height: 36px • Font: 14px
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium mb-1">Large Size</Label>
        <Select>
          <SelectTrigger className="w-72 !h-10 rounded-md text-sm px-3.5" size="default" aria-label="Select large option">
            <SelectValue placeholder="Large select (h-10)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lg1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Large Option 1</SelectItem>
            <SelectItem value="lg2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Large Option 2</SelectItem>
            <SelectItem value="lg3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt text-sm font-medium" >Large Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Height: 40px • Font: 14px
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different size variants for the Select component using Tailwind 4 design tokens. Sizes affect height, padding, font size, and border radius.'
      }
    }
  }
};

export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-full max-w-xs" aria-label="Select a timezone">
        <SelectValue placeholder="Select a timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="est" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Eastern Standard Time (EST)</SelectItem>
          <SelectItem value="cst" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Central Standard Time (CST)</SelectItem>
          <SelectItem value="mst" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Mountain Standard Time (MST)</SelectItem>
          <SelectItem value="pst" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Pacific Standard Time (PST)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Greenwich Mean Time (GMT)</SelectItem>
          <SelectItem value="cet" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Central European Time (CET)</SelectItem>
          <SelectItem value="eet" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Eastern European Time (EET)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="ist" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >India Standard Time (IST)</SelectItem>
          <SelectItem value="jst" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Japan Standard Time (JST)</SelectItem>
          <SelectItem value="cst-china" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >China Standard Time (CST)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Organized select options with groups, labels, and separators for better categorization.'
      }
    }
  }
};

export const Scrollable: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-full max-w-xs" aria-label="Select a country">
        <SelectValue placeholder="Select a country" />
      </SelectTrigger>
      <SelectContent className="!max-h-[300px]">
        <SelectItem value="us" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >United States</SelectItem>
        <SelectItem value="uk" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >United Kingdom</SelectItem>
        <SelectItem value="ca" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Canada</SelectItem>
        <SelectItem value="au" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Australia</SelectItem>
        <SelectItem value="de" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Germany</SelectItem>
        <SelectItem value="fr" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >France</SelectItem>
        <SelectItem value="it" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Italy</SelectItem>
        <SelectItem value="es" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Spain</SelectItem>
        <SelectItem value="nl" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Netherlands</SelectItem>
        <SelectItem value="se" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Sweden</SelectItem>
        <SelectItem value="no" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Norway</SelectItem>
        <SelectItem value="dk" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Denmark</SelectItem>
        <SelectItem value="fi" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Finland</SelectItem>
        <SelectItem value="pl" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Poland</SelectItem>
        <SelectItem value="jp" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Japan</SelectItem>
        <SelectItem value="cn" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >China</SelectItem>
        <SelectItem value="in" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >India</SelectItem>
        <SelectItem value="br" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Brazil</SelectItem>
        <SelectItem value="mx" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Mexico</SelectItem>
        <SelectItem value="ar" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Argentina</SelectItem>
      </SelectContent>
    </Select>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Select with many options that automatically becomes scrollable. Features built-in scroll buttons and keyboard navigation.'
      }
    }
  }
};

export const WithLabels: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="framework">Framework</Label>
        <Select>
          <SelectTrigger id="framework" aria-label="Select a framework">
            <SelectValue placeholder="Select a framework" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="next" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Next.js</SelectItem>
            <SelectItem value="react" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >React</SelectItem>
            <SelectItem value="vue" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Vue</SelectItem>
            <SelectItem value="svelte" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Svelte</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="role" className="flex items-start gap-0.5">
          <span>Language</span>
          <span className="text-destructive" style={{ lineHeight: "0.5" }}>
            •
          </span>
        </Label>
        <Select>
          <SelectTrigger id="language" aria-label="Select a language">
            <SelectValue placeholder="Select a language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="typescript" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >TypeScript</SelectItem>
            <SelectItem value="javascript" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >JavaScript</SelectItem>
            <SelectItem value="python" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Python</SelectItem>
            <SelectItem value="rust" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Rust</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">
          This field is required for your profile.
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Select components with labels, required indicators, and helper text for better accessibility.'
      }
    }
  }
};

export const InForms: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      role: '',
      department: '',
      status: '',
    });

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>User Settings</CardTitle>
          <CardDescription>Configure user role and permissions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="role" className="flex items-start gap-0.5">
              <span>Role</span>
              <span className="text-destructive" style={{ lineHeight: "0.5" }}>
                •
              </span>
            </Label>
            <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}>
              <SelectTrigger id="role" className="w-full" aria-label="Select a role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Administrator</SelectItem>
                <SelectItem value="editor" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Editor</SelectItem>
                <SelectItem value="viewer" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Viewer</SelectItem>
                <SelectItem value="guest" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Guest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Select value={formData.department} onValueChange={(value) => setFormData(prev => ({ ...prev, department: value }))}>
              <SelectTrigger id="department" className="w-full" aria-label="Select department">
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Engineering</SelectLabel>
                  <SelectItem value="frontend" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Frontend</SelectItem>
                  <SelectItem value="backend" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Backend</SelectItem>
                  <SelectItem value="devops" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >DevOps</SelectItem>
                </SelectGroup>
                <SelectSeparator />
                <SelectGroup>
                  <SelectLabel>Business</SelectLabel>
                  <SelectItem value="sales" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Sales</SelectItem>
                  <SelectItem value="marketing" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Marketing</SelectItem>
                  <SelectItem value="support" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Support</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
              <SelectTrigger id="status" className="w-full" aria-label="Select status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🟢 Active</SelectItem>
                <SelectItem value="inactive" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >⚫ Inactive</SelectItem>
                <SelectItem value="pending" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🟡 Pending</SelectItem>
                <SelectItem value="suspended" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🔴 Suspended</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-between items-center pt-2">
            <Badge variant="outline" className="text-xs">
              {Object.values(formData).filter(Boolean).length}/3 completed
            </Badge>
            <Button size="sm" disabled={!formData.role}>
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Select components integrated in a form with controlled state, validation, and grouped options.'
      }
    }
  }
};

export const StatusSelector: Story = {
  render: () => {
    const [status, setStatus] = React.useState('');

    const statuses = [
      { value: 'todo', label: 'To Do', color: 'text-gray-500', bg: 'bg-gray-100' },
      { value: 'in-progress', label: 'In Progress', color: 'text-blue-600', bg: 'bg-blue-100' },
      { value: 'review', label: 'In Review', color: 'text-yellow-600', bg: 'bg-yellow-100' },
      { value: 'done', label: 'Done', color: 'text-green-600', bg: 'bg-green-100' },
      { value: 'blocked', label: 'Blocked', color: 'text-red-600', bg: 'bg-red-100' },
    ];

    return (
      <div className="w-80 space-y-4">
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger aria-label="Select status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status.value} value={status.value} className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >
                <span className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${status.bg}`} />
                  <span className={status.color}>{status.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {status && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${statuses.find(s => s.value === status)?.bg}`} />
                <span className="text-sm font-medium">
                  Current Status: <span className={statuses.find(s => s.value === status)?.color}>
                    {statuses.find(s => s.value === status)?.label}
                  </span>
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Status selector with visual indicators using colors and icons for different states.'
      }
    }
  }
};

export const Positioning: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-sm">Popper Positioning (Default)</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select popper position">
            <SelectValue placeholder="Popper position" />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value="option1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="option2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
            <SelectItem value="option3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Uses floating positioning with collision detection
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Item Aligned Positioning</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select item aligned">
            <SelectValue placeholder="Item aligned" />
          </SelectTrigger>
          <SelectContent position="item-aligned">
            <SelectItem value="option1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="option2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
            <SelectItem value="option3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Aligns content with selected item
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Align Start</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select align start">
            <SelectValue placeholder="Align start" />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectItem value="option1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="option2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
            <SelectItem value="option3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Align End</Label>
        <Select>
          <SelectTrigger className="w-full max-w-xs" aria-label="Select align end">
            <SelectValue placeholder="Align end" />
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="option1" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 1</SelectItem>
            <SelectItem value="option2" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 2</SelectItem>
            <SelectItem value="option3" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >Option 3</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different positioning strategies and alignment options for the select dropdown content.'
      }
    }
  }
};

export const WithIcons: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <Label>Payment Method</Label>
        <Select>
          <SelectTrigger aria-label="Select payment method">
            <SelectValue placeholder="Select payment method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="credit-card" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >💳 Credit Card</SelectItem>
            <SelectItem value="paypal" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🅿️ PayPal</SelectItem>
            <SelectItem value="apple-pay" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🍎 Apple Pay</SelectItem>
            <SelectItem value="google-pay" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🌐 Google Pay</SelectItem>
            <SelectItem value="bank" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🏦 Bank Transfer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Priority Level</Label>
        <Select>
          <SelectTrigger aria-label="Select priority">
            <SelectValue placeholder="Select priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🔵 Low Priority</SelectItem>
            <SelectItem value="medium" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🟡 Medium Priority</SelectItem>
            <SelectItem value="high" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🟠 High Priority</SelectItem>
            <SelectItem value="critical" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🔴 Critical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>File Type</Label>
        <Select>
          <SelectTrigger aria-label="Select file type">
            <SelectValue placeholder="Select file type" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Documents</SelectLabel>
              <SelectItem value="pdf" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >📄 PDF Document</SelectItem>
              <SelectItem value="doc" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >📝 Word Document</SelectItem>
              <SelectItem value="xls" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >📊 Excel Spreadsheet</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Images</SelectLabel>
              <SelectItem value="jpg" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🖼️ JPEG Image</SelectItem>
              <SelectItem value="png" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >🎨 PNG Image</SelectItem>
              <SelectItem value="svg" className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >✨ SVG Vector</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Select options enhanced with icons/emojis for better visual recognition and user experience.'
      }
    }
  }
};

export const ComplexOptions: Story = {
  args: {
    size: "lg"
  },

  render: () => {
    const [selected, setSelected] = React.useState('');

    const options = [
      { value: 'starter', name: 'Starter Plan', price: '$9/mo', features: '10 projects' },
      { value: 'pro', name: 'Pro Plan', price: '$29/mo', features: '100 projects' },
      { value: 'enterprise', name: 'Enterprise Plan', price: '$99/mo', features: 'Unlimited projects' },
    ];

    return (
      <div className="w-96 space-y-4">
        <div className="space-y-2">
          <Label>Subscription Plan</Label>
          <Select value={selected} onValueChange={setSelected}>
            <SelectTrigger aria-label="Choose a subscription plan">
              <SelectValue placeholder="Choose a plan" />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value} className="hover:!bg-accent-alt focus:!bg-accent-alt data-[state=checked]:!bg-accent-alt" >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium">{option.name}</span>
                    <span className="text-xs text-muted-foreground">{option.price}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selected && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {options.find(o => o.value === selected)?.name}
              </CardTitle>
              <CardDescription>
                {options.find(o => o.value === selected)?.features}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {options.find(o => o.value === selected)?.price}
                </span>
                <Button size="sm">Subscribe</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  },

  parameters: {
    docs: {
      description: {
        story: 'Select with complex multi-line options showing additional information like prices and descriptions.'
      }
    }
  }
};
