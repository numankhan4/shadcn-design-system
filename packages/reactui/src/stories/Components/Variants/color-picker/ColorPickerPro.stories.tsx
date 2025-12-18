/**
 * @file ColorPicker.stories.tsx
 * @description Color Picker component story
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// Pro components (current implementation)
import {
  ProColorPicker,
  ProColorPickerSelection,
  ProColorPickerEyeDropper,
  ProColorPickerHue,
  ProColorPickerAlpha,
  ProColorPickerOutput,
  ProColorPickerFormat,
  // New components (recommended)
  ColorPickerForSmall,
  ColorPickerPopover,
} from "../../../../components/variants/color-picker/index";

const meta: Meta = {
  title: "Variants/Color Picker",
  component: ProColorPicker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
The ColorPicker component provides an interactive color selection interface built with shadcn/ui principles and Tailwind CSS. It offers a comprehensive API for color manipulation with accessibility support and dark mode theming.

## API Overview

The ColorPicker API allows developers to create fully customizable color selection experiences. It supports controlled and uncontrolled usage patterns, multiple color formats, and extensive customization options.

## Props

- **value**: Controlled color value (string, e.g., "#ff0000") - Use this for controlled components where the parent manages the color state
- **defaultValue**: Initial color value (string, e.g., "#522424") - Sets the starting color for uncontrolled components
- **onChange**: Callback function triggered whenever the selected color changes. Receives the new color value as a string parameter (e.g., "#ff0000"). This callback is called during user interactions like dragging sliders, clicking swatches, or using the eye dropper tool. Use this to update your component's state and perform side effects like saving preferences or updating other UI elements
- **showAlpha**: Show/hide the alpha transparency slider (boolean, default: true) - Controls visibility of opacity controls
- **showEyeDropper**: Show/hide the eye dropper tool for picking colors from screen (boolean, default: true) - Enables/disables screen color sampling
- **showFormatSwitch**: Show/hide the format switcher (hex/rgb/hsl) (boolean, default: true) - Toggles format selection UI
- **showCopyButton**: Show/hide the copy button for copying the color value (boolean, default: true) - Enables/disables copy-to-clipboard functionality
- **disabled**: Disable the picker (boolean) - Makes the entire picker non-interactive when true
- **className**: Custom class name (string) - Additional CSS classes for styling
- **aria-label**: Accessibility label (string) - Screen reader description for the picker
- **format/mode**: Color format ("hex" | "rgb" | "hsl" | "css") - Controls the default color representation format

## Features

- **Multiple Color Formats**: Support for HEX, RGB, HSL, and CSS color formats
- **Eye Dropper Tool**: Screen color sampling using the EyeDropper API (where supported)
- **Alpha Transparency**: Full opacity control with visual feedback
- **Copy to Clipboard**: One-click copying of color values
- **Accessibility**: Full keyboard navigation and screen reader support
- **Dark Mode**: Automatic theming that adapts to your application's theme
- **Pixel-Perfect**: Carefully crafted UI that matches design system standards

The component provides a pixel-perfect interface for color selection with robust error handling and performance optimizations.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import {
  ColorPicker,
  ColorPickerSelection,
  ColorPickerEyeDropper,
  ColorPickerHue,
  ColorPickerAlpha,
  ColorPickerOutput,
  ColorPickerFormat
} from "@c4/reactui";

export default function DefaultColorPicker() {
  return (
    <div style={{ width: 334 }}>
      <ColorPicker
        defaultValue="#522424"
        className="w-full rounded-md border bg-background p-4 shadow-sm"
      >
        <ColorPickerSelection className="aspect-square w-full overflow-hidden rounded-md border" />
        <div className="flex items-center gap-4">
          <ColorPickerEyeDropper />
          <div className="grid w-full gap-1">
            <ColorPickerHue />
            <ColorPickerAlpha />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ColorPickerOutput />
          <ColorPickerFormat />
        </div>
      </ColorPicker>
    </div>
  );
}
`,
      },
    },
  },
  render: () => (
    <div style={{ width: 334 }}>
      <ProColorPicker
       showAlpha={false}
        showCopyButton={false}
        showInput={false}
        showFormatSwitch={false}
        showEyeDropper={false}
        defaultValue="#522424"
        className="w-full rounded-md border bg-background p-4 [box-shadow:var(--shadow-default-md)]"
      >
        <ProColorPickerSelection className="aspect-square w-full overflow-hidden rounded-md" />
        <div className="flex items-center gap-4">
          <ProColorPickerEyeDropper />
          <div className="grid w-full gap-1">
            <ProColorPickerHue />
            <ProColorPickerAlpha />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ProColorPickerOutput />
          <ProColorPickerFormat />
        </div>
      </ProColorPicker>
    </div>  
  ),
};

export const SmallCard: Story = {
  name: "Small Variant",
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import { ColorPickerForSmall } from "@c4/reactui";

export default function SmallColorPicker() {
  return (
    <ColorPickerForSmall
      defaultValue="#522424"
      showAlpha={false}
      showCopyButton={false}
      showFormatSwitch={false}
      showEyeDropper={false}
      className="rounded-lg border bg-background p-4 shadow-[var(--shadow-md-1,_0_4px_6px_-1px_rgba(0,0,0,0.1)),_var(--shadow-md-2,_0_2px_4px_-2px_rgba(0,0,0,0.1))]"
    />
  );
}
`,
      },
    },
  },
  render: () => {
    return (
      <ColorPickerForSmall
        size="sm"
        defaultValue="#522424"
        showAlpha={false}
        showCopyButton={false}
        showFormatSwitch={false}
        showEyeDropper={false}
        className="rounded-lg border bg-background p-4 shadow-[var(--shadow-md-1,_0_4px_6px_-1px_rgba(0,0,0,0.1)),_var(--shadow-md-2,_0_2px_4px_-2px_rgba(0,0,0,0.1))]"
      />
    );
  },
};

export const PopoverPicker: Story = {
  name: "Popover Variant",
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import { ColorPickerPopover } from "@c4/reactui";

export default function PopoverColorPicker() {
  return (
    <ColorPickerPopover defaultValue="#522424" triggerLabel="Pick Color" />
  );
}
`,
      },
    },
  },
  render: () => (
    <ColorPickerPopover defaultValue="#522424" triggerLabel="Pick Color" />
  ),
};
