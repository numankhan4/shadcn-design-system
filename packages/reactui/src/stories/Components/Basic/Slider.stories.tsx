import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from "../../../components/ui/slider";
import { Label } from "../../../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";

interface SliderPlaygroundProps {
  disabled: boolean;
  min: number;
  max: number;
  step: number;
  orientation: 'horizontal' | 'vertical';
  defaultValue: number[];
  showValue: boolean;
  inverted: boolean;
}

const meta: Meta<SliderPlaygroundProps> = {
  title: 'Components/Basic/Slider',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An interactive range input where the user selects a value from within a given range. Built on Radix UI with full keyboard navigation, touch optimization, and proper ARIA support for accessibility.'
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disable the slider component',
      name: 'Disabled',
      defaultValue: false,
    },
    min: {
      control: { type: 'number' },
      description: 'Minimum allowed value',
      name: 'Min',
      defaultValue: 0,
    },
    max: {
      control: { type: 'number' },
      description: 'Maximum allowed value',
      name: 'Max',
      defaultValue: 100,
    },
    step: {
      control: { type: 'number' },
      description: 'Value increment for precise control',
      name: 'Step',
      defaultValue: 1,
    },
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Slider direction and layout',
      name: 'Orientation',
      defaultValue: 'horizontal',
    },
    defaultValue: {
      control: 'object',
      description: 'Initial value(s) for slider (array for single/range)',
      name: 'Default Value',
      defaultValue: [50],
    },
    showValue: {
      control: 'boolean',
      description: 'Display current value(s) above slider',
      name: 'Show Value',
      defaultValue: true,
    },
    inverted: {
      control: 'boolean',
      description: 'Invert the slider direction',
      name: 'Inverted',
      defaultValue: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<number[]>(args.defaultValue);

    React.useEffect(() => {
      setValue(args.defaultValue);
    }, [args.defaultValue]);

    return (
      <div className={args.orientation === 'vertical' ? "flex items-center gap-4 h-[300px]" : "w-full max-w-[800px] space-y-4"}>
        {args.showValue && (
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">
              Value: {value.join(' - ')}
            </Label>
          </div>
        )}
        <Slider
          value={value}
          onValueChange={setValue}
          disabled={args.disabled}
          min={args.min}
          max={args.max}
          step={args.step}
          orientation={args.orientation}
          inverted={args.inverted}
          className={args.orientation === 'vertical' ? 'h-full' : ''}
        />
      </div>
    );
  },
  args: {
    disabled: false,
    min: 0,
    max: 100,
    step: 1,
    orientation: 'horizontal',
    defaultValue: [50],
    showValue: true,
    inverted: false,
  },
};

export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState([50]);

    return (
      <div className="w-full max-w-[800px] space-y-4">
        <div className="flex items-center justify-between">
          <Label>Volume</Label>
          <span className="text-sm text-muted-foreground">{value[0]}%</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          step={1}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A basic slider with a single value and label showing the current selection.'
      }
    }
  }
};

export const RangeSelection: Story = {
  render: () => {
    const [value, setValue] = React.useState([25, 75]);

    return (
      <div className="w-full max-w-[800px] space-y-4">
        <div className="flex items-center justify-between">
          <Label>Price Range</Label>
          <span className="text-sm text-muted-foreground">
            ${value[0]} - ${value[1]}
          </span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={0}
          max={100}
          step={1}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A dual-handle slider for selecting a range of values, perfect for price filters or date ranges.'
      }
    }
  }
};

export const WithSteps: Story = {
  render: () => (
    <div className="w-full max-w-[800px] space-y-6">
      <div className="space-y-2">
        <Label className="text-sm">Fine Control (step: 1)</Label>
        <Slider defaultValue={[50]} max={100} step={1} />
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Coarse Control (step: 10)</Label>
        <Slider defaultValue={[50]} max={100} step={10} />
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Decimal Steps (step: 0.1)</Label>
        <Slider defaultValue={[5.5]} min={0} max={10} step={0.1} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Sliders with different step values for fine or coarse control. Use appropriate steps based on the use case.'
      }
    }
  }
};

export const States: Story = {
  render: () => (
    <div className="w-full max-w-[800px] space-y-6">
      <div className="space-y-2">
        <Label className="text-sm">Normal</Label>
        <Slider defaultValue={[50]} />
      </div>

      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">Disabled</Label>
        <Slider defaultValue={[50]} disabled />
      </div>

      <div className="space-y-2">
        <Label className="text-sm">With Min/Max Values</Label>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">0</span>
          <Slider defaultValue={[25]} min={0} max={50} className="flex-1" />
          <span className="text-xs text-muted-foreground">50</span>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm">Inverted</Label>
        <Slider defaultValue={[50]} inverted />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different states of the slider component including disabled, with min/max labels, and inverted direction.'
      }
    }
  }
};

export const Sizes: Story = {
  render: () => {
    const [smValue, setSmValue] = React.useState([50]);
    const [mdValue, setMdValue] = React.useState([50]);
    const [lgValue, setLgValue] = React.useState([50]);

    return (
      <div className="w-full max-w-[800px] space-y-8">
        {/* Small (sm) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Small (sm)</Label>
            <span className="text-xs text-muted-foreground">{smValue[0]}%</span>
          </div>
          <Slider
            value={smValue}
            onValueChange={setSmValue}
            className="[&_[data-slot='slider-track']]:h-1.5 [&_[data-slot='slider-thumb']]:size-4"
          />
          <p className="text-xs text-muted-foreground">
            Thumb: 16×16px, Track: 6px height
          </p>
        </div>

        {/* Medium (md) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Medium (md)</Label>
            <span className="text-xs text-muted-foreground">{mdValue[0]}%</span>
          </div>
          <Slider
            value={mdValue}
            onValueChange={setMdValue}
            className="[&_[data-slot='slider-track']]:h-2 [&_[data-slot='slider-thumb']]:size-4"
          />
          <p className="text-xs text-muted-foreground">
            Thumb: 16×16px, Track: 8px height
          </p>
        </div>

        {/* Large (lg) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Large (lg)</Label>
            <span className="text-xs text-muted-foreground">{lgValue[0]}%</span>
          </div>
          <Slider
            value={lgValue}
            onValueChange={setLgValue}
            className="[&_[data-slot='slider-track']]:h-3 [&_[data-slot='slider-thumb']]:size-4"
          />
          <p className="text-xs text-muted-foreground">
            Thumb: 16×16px, Track: 12px height
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Three size variants for the slider component with different track heights while maintaining consistent thumb size. Use sm for compact interfaces, md for standard usage, and lg for more prominent controls.'
      },
      source: {
        code: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function SliderSizes() {
  const [smValue, setSmValue] = React.useState([50]);
  const [mdValue, setMdValue] = React.useState([50]);
  const [lgValue, setLgValue] = React.useState([50]);

  return (
    <div className="space-y-8">
      {/* Small (sm) */}
      <div className="space-y-3">
        <Label>Small (sm)</Label>
        <Slider
          value={smValue}
          onValueChange={setSmValue}
          className="[&_[data-slot='slider-track']]:h-1.5 [&_[data-slot='slider-thumb']]:size-4"
        />
      </div>

      {/* Medium (md) */}
      <div className="space-y-3">
        <Label>Medium (md)</Label>
        <Slider
          value={mdValue}
          onValueChange={setMdValue}
          className="[&_[data-slot='slider-track']]:h-2 [&_[data-slot='slider-thumb']]:size-4"
        />
      </div>

      {/* Large (lg) */}
      <div className="space-y-3">
        <Label>Large (lg)</Label>
        <Slider
          value={lgValue}
          onValueChange={setLgValue}
          className="[&_[data-slot='slider-track']]:h-3 [&_[data-slot='slider-thumb']]:size-4"
        />
      </div>
    </div>
  );
}`
      }
    }
  }
};

export const VolumeControl: Story = {
  render: () => {
    const [volume, setVolume] = React.useState([70]);

    const getVolumeIcon = (vol: number) => {
      if (vol === 0) return "🔇";
      if (vol < 30) return "🔈";
      if (vol < 70) return "🔉";
      return "🔊";
    };

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base">Audio Control</CardTitle>
          <CardDescription>Adjust volume level</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 md:px-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl">{getVolumeIcon(volume[0])}</span>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="flex-1"
            />
            <Badge variant="secondary" className="min-w-[48px] justify-center">
              {volume[0]}%
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A volume control slider with visual indicators that change based on the volume level.'
      }
    }
  }
};

export const SettingsPanel: Story = {
  render: () => {
    const [brightness, setBrightness] = React.useState([80]);
    const [contrast, setContrast] = React.useState([50]);
    const [saturation, setSaturation] = React.useState([60]);

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle>Image Settings</CardTitle>
          <CardDescription>Adjust image display properties</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-4 md:px-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="brightness">Brightness</Label>
              <span className="text-sm text-muted-foreground">{brightness[0]}%</span>
            </div>
            <Slider
              id="brightness"
              value={brightness}
              onValueChange={setBrightness}
              max={100}
              step={1}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="contrast">Contrast</Label>
              <span className="text-sm text-muted-foreground">{contrast[0]}%</span>
            </div>
            <Slider
              id="contrast"
              value={contrast}
              onValueChange={setContrast}
              max={100}
              step={1}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="saturation">Saturation</Label>
              <span className="text-sm text-muted-foreground">{saturation[0]}%</span>
            </div>
            <Slider
              id="saturation"
              value={saturation}
              onValueChange={setSaturation}
              max={100}
              step={1}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setBrightness([80]);
                setContrast([50]);
                setSaturation([60]);
              }}
            >
              Reset
            </Button>
            <Button size="sm">Apply Changes</Button>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Multiple related sliders grouped together in a settings panel, commonly used for image editing or preferences.'
      }
    }
  }
};

export const PriceRangeFilter: Story = {
  render: () => {
    const [priceRange, setPriceRange] = React.useState([200, 800]);

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base">Filter by Price</CardTitle>
          <CardDescription>Select your price range</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 md:px-6">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={0}
            max={1000}
            step={10}
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label className="text-xs text-muted-foreground">Min:</Label>
              <Badge variant="default">${priceRange[0]}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Label className="text-xs text-muted-foreground">Max:</Label>
              <Badge variant="default">${priceRange[1]}</Badge>
            </div>
          </div>
          <Button className="w-full" size="sm">Apply Filter</Button>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A price range filter with dual handles, commonly used in e-commerce applications.'
      }
    }
  }
};

export const VerticalOrientation: Story = {
  render: () => {
    const [value1, setValue1] = React.useState([50]);
    const [value2, setValue2] = React.useState([75]);
    const [value3, setValue3] = React.useState([30]);

    return (
      <div className="flex items-start gap-8">
        <div className="flex flex-col items-center gap-2 h-[300px]">
          <Label className="text-sm">Bass</Label>
          <Slider
            value={value1}
            onValueChange={setValue1}
            orientation="vertical"
            className="h-full"
          />
          <span className="text-xs text-muted-foreground min-w-[33px] text-center">{value1[0]}%</span>
        </div>

        <div className="flex flex-col items-center gap-2 h-[300px]">
          <Label className="text-sm">Mid</Label>
          <Slider
            value={value2}
            onValueChange={setValue2}
            orientation="vertical"
            className="h-full"
          />
          <span className="text-xs text-muted-foreground min-w-[33px] text-center">{value2[0]}%</span>
        </div>

        <div className="flex flex-col items-center gap-2 h-[300px]">
          <Label className="text-sm">Treble</Label>
          <Slider
            value={value3}
            onValueChange={setValue3}
            orientation="vertical"
            className="h-full"
          />
          <span className="text-xs text-muted-foreground min-w-[33px] text-center">{value3[0]}%</span>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical sliders for audio equalizer controls or other settings where vertical layout makes sense.'
      }
    }
  }
};

export const WithCustomMarks: Story = {
  render: () => {
    const [value, setValue] = React.useState([3]);
    const marks = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];
    const transform = ['0', '-11', '0', '16', '0'];

    return (
      <div className="w-full max-w-[800px] space-y-4">
        <div className="flex items-center justify-between">
          <Label>Priority Level</Label>
          <Badge variant="outline">{marks[value[0]]}</Badge>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={0}
          max={4}
          step={1}
        />
        <div className="flex justify-between text-xs text-muted-foreground px-1">
          {marks.map((mark, index) => (
              <span
                  key={index}
                  className={`inline-block ${value[0] === index ? 'text-primary font-medium' : ''}`}
                  style={{
                    transform: transform[index] !== '0' ? `translateX(${transform[index]}px)` : undefined
                  }}
              >
                {mark}
              </span>
          ))}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A slider with custom labeled marks to provide context for discrete values.'
      }
    }
  }
};

export const WithValueCommit: Story = {
  render: () => {
    const [value, setValue] = React.useState([50]);
    const [committedValue, setCommittedValue] = React.useState([50]);
    const [changeCount, setChangeCount] = React.useState(0);

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base">Value Change Events</CardTitle>
          <CardDescription>Demonstrating onValueChange vs onValueCommit</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 md:px-6">
          <div className="space-y-2">
            <Slider
              value={value}
              onValueChange={(newValue) => {
                setValue(newValue);
                setChangeCount(prev => prev + 1);
              }}
              onValueCommit={setCommittedValue}
              max={100}
              step={1}
            />
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current (dragging):</span>
              <span className="font-medium">{value[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Committed (released):</span>
              <span className="font-medium">{committedValue[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Changes fired:</span>
              <Badge variant="default">{changeCount}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the difference between onValueChange (fires during drag) and onValueCommit (fires when released).'
      }
    }
  }
};

export const TemperatureControl: Story = {
  render: () => {
    const [temp, setTemp] = React.useState([72]);

    const getTempColor = (temperature: number) => {
      if (temperature < 65) return 'text-blue-500';
      if (temperature < 72) return 'text-cyan-500';
      if (temperature < 78) return 'text-green-500';
      if (temperature < 85) return 'text-orange-500';
      return 'text-red-500';
    };

    const getTempLabel = (temperature: number) => {
      if (temperature < 65) return 'Cold';
      if (temperature < 72) return 'Cool';
      if (temperature < 78) return 'Comfortable';
      if (temperature < 85) return 'Warm';
      return 'Hot';
    };

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base">Thermostat</CardTitle>
          <CardDescription>Set your desired temperature</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 md:px-6">
          <div className="text-center">
            <div className={`text-4xl font-bold ${getTempColor(temp[0])}`}>
              {temp[0]}°F
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {getTempLabel(temp[0])}
            </div>
          </div>
          <Slider
            value={temp}
            onValueChange={setTemp}
            min={60}
            max={90}
            step={1}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>60°F</span>
            <span>90°F</span>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A temperature control slider with visual feedback that changes color based on the selected temperature.'
      }
    }
  }
};

export const TimelineControl: Story = {
  render: () => {
    const [position, setPosition] = React.useState([30]);
    const totalDuration = 180; // 3 minutes

    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
      <Card className="w-full max-w-[800px] py-4 md:py-6">
        <CardHeader className="px-4 md:px-6">
          <CardTitle className="text-base">Video Player</CardTitle>
          <CardDescription>Sample media timeline control</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 md:px-6">
          <Slider
            value={position}
            onValueChange={setPosition}
            min={0}
            max={totalDuration}
            step={1}
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground min-w-[60px] text-left">{formatTime(position[0])}</span>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => setPosition([Math.max(0, position[0] - 10)])}>
                ⏮
              </Button>
              <Button size="icon">
                ▶
              </Button>
              <Button size="icon" variant="outline" onClick={() => setPosition([Math.min(totalDuration, position[0] + 10)])}>
                ⏭
              </Button>
            </div>
            <span className="text-muted-foreground min-w-[60px] text-right">{formatTime(totalDuration)}</span>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'A media timeline control showing how sliders can be used for video/audio scrubbing.'
      }
    }
  }
};

// Color Variant Component
interface ColorVariant {
  name: string;
  description: string;
  tokenName: string;
  oklch: string;
  sliderClassName: string;
  codeExample: string;
}

const ColorVariantCard: React.FC<{ variant: ColorVariant }> = ({ variant }) => {
  const [value, setValue] = React.useState([35]);
  const [showCode, setShowCode] = React.useState(false);

  return (
    <Card className="w-full py-4 md:py-6">
      <CardHeader className="px-4 md:px-6">
        <CardTitle className="text-base">{variant.name}</CardTitle>
        <CardDescription>{variant.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 px-4 md:px-6">
        {/* Live Demo */}
        <div className="space-y-3">
          <Label className="text-xs font-medium text-muted-foreground">Live Demo</Label>
          <div className={variant.sliderClassName + " p-4 rounded-md bg-muted/30"}>
            <div className="flex items-center justify-between mb-4">
              <Label className="text-sm">Value: {value[0]}%</Label>
            </div>
            <Slider
              value={value}
              onValueChange={setValue}
              max={100}
              step={1}
            />
          </div>
        </div>

        {/* Token Information */}
        <div className="space-y-2 text-sm border-t pt-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Token:</span>
            <Badge variant="outline" className="font-mono">{variant.tokenName}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">OKLCH Value:</span>
            <Badge variant="secondary" className="font-mono text-xs">{variant.oklch}</Badge>
          </div>
        </div>

        {/* Code Example */}
        <div className="border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setShowCode(!showCode)}
          >
            {showCode ? 'Hide' : 'Show'} Code Example
          </Button>
          {showCode && (
            <pre className="mt-3 p-3 bg-muted rounded-md overflow-x-auto text-xs">
              <code className="text-foreground">{variant.codeExample}</code>
            </pre>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const ColorVariations: Story = {
  render: () => {
    const colorVariants: ColorVariant[] = [
      {
        name: 'Primary',
        description: 'Default primary color (blue) - best for main interactions and CTAs',
        tokenName: '--color-primary',
        oklch: 'oklch(42.992% 0.23059 265.610)',
        sliderClassName: '[&_[data-slot="slider-range"]]:bg-primary [&_[data-slot="slider-thumb"]]:border-primary',
        codeExample: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function PrimarySlider() {
  const [value, setValue] = React.useState([35]);

  return (
    <div className="space-y-2">
      <Label>Primary Color Slider</Label>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
      />
    </div>
  );
}`
      },
      {
        name: 'Info',
        description: 'Information state (light blue) - use for informational or secondary actions',
        tokenName: '--color-info',
        oklch: 'oklch(50.960% 0.10755 236.315)',
        sliderClassName: '[&_[data-slot="slider-range"]]:bg-info [&_[data-slot="slider-track"]]:bg-info/20 [&_[data-slot="slider-thumb"]]:border-info',
        codeExample: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function InfoSlider() {
  const [value, setValue] = React.useState([35]);

  return (
    <div className="space-y-2">
      <Label>Info Color Slider</Label>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
        className="[&_[data-slot='slider-range']]:bg-info [&_[data-slot='slider-track']]:bg-info/20 [&_[data-slot='slider-thumb']]:border-info"
      />
    </div>
  );
}`
      },
      {
        name: 'Success',
        description: 'Success state (green) - use for positive actions, confirmations, or completed states',
        tokenName: '--color-success',
        oklch: 'oklch(50.215% 0.12996 147.870)',
        sliderClassName: '[&_[data-slot="slider-range"]]:bg-success [&_[data-slot="slider-track"]]:bg-success/20 [&_[data-slot="slider-thumb"]]:border-success',
        codeExample: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function SuccessSlider() {
  const [value, setValue] = React.useState([35]);

  return (
    <div className="space-y-2">
      <Label>Success Color Slider</Label>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
        className="[&_[data-slot='slider-range']]:bg-success [&_[data-slot='slider-track']]:bg-success/20 [&_[data-slot='slider-thumb']]:border-success"
      />
    </div>
  );
}`
      },
      {
        name: 'Warning',
        description: 'Warning state (orange) - use for alerts, cautions, or attention-needed states',
        tokenName: '--color-warning',
        oklch: 'oklch(51.360% 0.13204 51.533)',
        sliderClassName: '[&_[data-slot="slider-range"]]:bg-warning [&_[data-slot="slider-track"]]:bg-warning/20 [&_[data-slot="slider-thumb"]]:border-warning',
        codeExample: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function WarningSlider() {
  const [value, setValue] = React.useState([35]);

  return (
    <div className="space-y-2">
      <Label>Warning Color Slider</Label>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
        className="[&_[data-slot='slider-range']]:bg-warning [&_[data-slot='slider-track']]:bg-warning/20 [&_[data-slot='slider-thumb']]:border-warning"
      />
    </div>
  );
}`
      },
      {
        name: 'Destructive',
        description: 'Destructive state (red) - use for dangerous actions, deletions, or error states',
        tokenName: '--color-destructive',
        oklch: 'oklch(53.799% 0.20821 21.681)',
        sliderClassName: '[&_[data-slot="slider-range"]]:bg-destructive [&_[data-slot="slider-track"]]:bg-destructive/20 [&_[data-slot="slider-thumb"]]:border-destructive',
        codeExample: `import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export default function DestructiveSlider() {
  const [value, setValue] = React.useState([35]);

  return (
    <div className="space-y-2">
      <Label>Destructive Color Slider</Label>
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
        className="[&_[data-slot='slider-range']]:bg-destructive [&_[data-slot='slider-track']]:bg-destructive/20 [&_[data-slot='slider-thumb']]:border-destructive"
      />
    </div>
  );
}`
      }
    ];

    return (
      <div className="w-full space-y-8 px-4 md:px-6">
        {/* Overview Section */}
        <div className="space-y-3 p-4 bg-muted/30 rounded-lg border">
          <h3 className="font-semibold">Color Variations Guide</h3>
          <p className="text-sm text-muted-foreground">
            The Slider component uses the <Badge variant="outline">primary</Badge> color by default. To use different colors, apply the appropriate Tailwind classes to override the range and thumb colors using CSS custom properties.
          </p>
          <p className="text-sm text-muted-foreground">
            Use the <Badge variant="outline">className</Badge> prop with the data-slot selectors to target specific parts of the slider.
          </p>
        </div>

        {/* Theme Awareness Note */}
        <div className="space-y-2 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
            ✨ Theme Aware Colors
          </p>
          <p className="text-xs text-blue-800 dark:text-blue-200">
            All color tokens automatically adjust for light mode, dark mode, high contrast, and high contrast dark mode. No additional configuration needed!
          </p>
        </div>

        {/* Color Variants Grid */}
        <div className="grid grid-cols-1 gap-6">
          {colorVariants.map((variant) => (
            <ColorVariantCard key={variant.name} variant={variant} />
          ))}
        </div>

        {/* Implementation Best Practices */}
        <Card className="w-full py-4 md:py-6">
          <CardHeader className="px-4 md:px-6">
            <CardTitle className="text-base">Implementation Best Practices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 px-4 md:px-6">
            <div className="space-y-3 text-sm">
              <div>
                <h4 className="font-semibold mb-2">1. Using with className Prop</h4>
                <pre className="p-2 bg-muted rounded text-xs overflow-x-auto">
                  <code>{`<Slider
  value={value}
  onValueChange={setValue}
  className="[&_[data-slot='slider-range']]:bg-success [&_[data-slot='slider-thumb']]:border-success"
/>`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-semibold mb-2">2. Creating a Wrapper Component</h4>
                <pre className="p-2 bg-muted rounded text-xs overflow-x-auto">
                  <code>{`// Better for reusability
export function SuccessSlider(props: SliderProps) {
  return (
    <Slider
      {...props}
      className="[&_[data-slot='slider-range']]:bg-success [&_[data-slot='slider-thumb']]:border-success"
    />
  );
}`}</code>
                </pre>
              </div>

              <div>
                <h4 className="font-semibold mb-2">3. Color Token Reference</h4>
                <div className="space-y-2">
                  <p className="text-muted-foreground">Available color tokens in tokens.theme.css:</p>
                  <ul className="space-y-1 ml-4 text-muted-foreground list-disc">
                    <li><Badge variant="outline" className="text-xs">--color-primary</Badge> - Blue (default)</li>
                    <li><Badge variant="outline" className="text-xs">--color-info</Badge> - Light Blue</li>
                    <li><Badge variant="outline" className="text-xs">--color-success</Badge> - Green</li>
                    <li><Badge variant="outline" className="text-xs">--color-warning</Badge> - Orange</li>
                    <li><Badge variant="outline" className="text-xs">--color-destructive</Badge> - Red</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">4. Data-slot Selectors</h4>
                <p className="text-muted-foreground mb-2">Target specific slider parts:</p>
                <ul className="space-y-1 ml-4 text-muted-foreground list-disc">
                  <li><code className="text-xs bg-muted px-1 rounded">[data-slot='slider-track']</code> - Inactive track background</li>
                  <li><code className="text-xs bg-muted px-1 rounded">[data-slot='slider-range']</code> - Active range foreground</li>
                  <li><code className="text-xs bg-muted px-1 rounded">[data-slot='slider-thumb']</code> - Draggable thumb element</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">5. Accessibility Considerations</h4>
                <ul className="space-y-1 ml-4 text-muted-foreground list-disc">
                  <li>Ensure sufficient contrast between range color and background</li>
                  <li>Test with keyboard navigation (arrow keys)</li>
                  <li>Verify screen reader announcements (ARIA labels included)</li>
                  <li>Test with high contrast mode enabled</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Comprehensive showcase of Slider color variations using design system color tokens. Each variant includes a live demo, token information, OKLCH values, and copy-paste code examples. All colors are theme-aware and automatically adjust for light/dark and high contrast modes.'
      }
    }
  }
};
