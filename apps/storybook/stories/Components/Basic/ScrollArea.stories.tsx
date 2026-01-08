import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollArea, ScrollBar } from "@c4/reactui/components/ui/scroll-area";
import { Separator } from "@c4/reactui/components/ui/separator";

interface ScrollAreaPlaygroundProps {
  height: string;
  width: string;
  orientation: 'vertical' | 'horizontal' | 'both';
  type: 'hover' | 'always' | 'auto' | 'scroll';
  scrollHideDelay: number;
  showBorder: boolean;
  showPadding: boolean;
  cornerRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  contentType: 'text' | 'list' | 'code' | 'mixed';
  contentLength: 'short' | 'medium' | 'long' | 'very-long';
}

const meta: Meta<ScrollAreaPlaygroundProps> = {
  title: 'Components/Basic/ScrollArea',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Augments native scroll functionality for custom, cross-browser styling. Built on Radix UI ScrollArea primitive with native scrolling behavior preserved.'
      }
    },
  },
  tags: ['autodocs'],
  argTypes: {
    height: {
      control: { type: 'select' },
      options: ['100px', '200px', '300px', '400px', '500px', '50vh', '60vh'],
      description: 'Container height - scroll area needs explicit dimensions',
      name: 'Height',
    },
    width: {
      control: { type: 'select' },
      options: ['200px', '300px', '400px', '500px', '600px', '50vw', '100%'],
      description: 'Container max-width - explicit max-width for responsive scrolling',
      name: 'Max Width',
    },
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal', 'both'],
      description: 'Scroll direction(s) - determines which scrollbars are available',
      name: 'Orientation',
    },
    type: {
      control: { type: 'select' },
      options: ['hover', 'always', 'auto', 'scroll'],
      description: 'Scrollbar visibility behavior',
      name: 'Scrollbar Type',
    },
    scrollHideDelay: {
      control: { type: 'range', min: 0, max: 3000, step: 100 },
      description: 'Milliseconds before auto-hide (applies to hover and scroll types)',
      name: 'Hide Delay (ms)',
    },
    showBorder: {
      control: 'boolean',
      description: 'Add border around scroll area for visual boundaries',
      name: 'Show Border',
    },
    showPadding: {
      control: 'boolean',
      description: 'Add padding to content inside scroll area',
      name: 'Show Padding',
    },
    cornerRadius: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg', 'xl'],
      description: 'Border radius of scroll area container',
      name: 'Corner Radius',
    },
    contentType: {
      control: { type: 'select' },
      options: ['text', 'list', 'code', 'mixed'],
      description: 'Type of content to display in scroll area',
      name: 'Content Type',
    },
    contentLength: {
      control: { type: 'select' },
      options: ['short', 'medium', 'long', 'very-long'],
      description: 'Amount of content to display',
      name: 'Content Length',
    },
  },
  args: {
    height: '200px',
    width: '400px',
    orientation: 'vertical',
    type: 'hover',
    scrollHideDelay: 600,
    showBorder: true,
    showPadding: true,
    cornerRadius: 'md',
    contentType: 'text',
    contentLength: 'long',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import { ScrollArea, ScrollBar } from "@c4/reactui";

export default function ScrollAreaPlayground() {
  return (
    <ScrollArea
      className="rounded-md border p-4 h-[200px] w-[400px]"
      type="hover"
      scrollHideDelay={600}
    >
      <p className="text-sm leading-6">
        Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place...
      </p>
      <ScrollBar orientation="vertical" />
    </ScrollArea>
  );
}
`,
      },
      description: {
        story: 'Interactive playground to customize ScrollArea behavior, dimensions, styling, and content with real-time controls.'
      }
    }
  },
  render: (args) => {
    const getRadiusClass = () => {
      switch (args.cornerRadius) {
        case 'none':
          return 'rounded-none';
        case 'sm':
          return 'rounded-sm';
        case 'lg':
          return 'rounded-lg';
        case 'xl':
          return 'rounded-xl';
        default:
          return 'rounded-md';
      }
    };

    const getBorderClass = () => args.showBorder ? 'border' : '';
    const getPaddingClass = () => args.showPadding ? 'p-4' : '';

    const generateTextContent = () => {
      const shortText = "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place.";
      const mediumText = shortText + " The king was furious, but he couldn't seem to stop Jokester. And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh.";
      const longText = mediumText + " And once they started laughing, they couldn't stop. The laughter spread throughout the kingdom, bringing joy and happiness to everyone. The king realized that perhaps a little humor wasn't such a bad thing after all.";
      const veryLongText = longText + " From that day forward, the kingdom became known as the happiest place in all the land, where laughter echoed through the streets and joy filled every heart. Visitors came from far and wide just to experience the infectious happiness that had taken root in this magical place.";
      
      switch (args.contentLength) {
        case 'short':
          return shortText;
        case 'medium':
          return mediumText;
        case 'long':
          return longText;
        case 'very-long':
          return veryLongText + " " + veryLongText + " " + veryLongText;
        default:
          return longText;
      }
    };

    const generateListContent = () => {
      const items = [
        "Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew",
        "Ice Apple", "Jackfruit", "Kiwi", "Lemon", "Mango", "Nectarine", "Orange", "Papaya",
        "Quince", "Raspberry", "Strawberry", "Tangerine", "Ugli fruit", "Vanilla bean",
        "Watermelon", "Xigua", "Yellow passion fruit", "Zucchini"
      ];

      let displayItems = items;
      if (args.contentLength === 'short') displayItems = items.slice(0, 5);
      else if (args.contentLength === 'medium') displayItems = items.slice(0, 12);
      else if (args.contentLength === 'very-long') displayItems = [...items, ...items, ...items];

      return displayItems.map((item, index) => (
        <div key={index} className="flex items-center space-x-2 py-1">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span>{item}</span>
        </div>
      ));
    };

    const generateCodeContent = () => {
      const codeLines = [
        "import React from 'react';",
        "import { ScrollArea } from '@/components/ui/scroll-area';",
        "",
        "function MyComponent() {",
        "  const [data, setData] = React.useState([]);",
        "",
        "  React.useEffect(() => {",
        "    // Fetch data from API",
        "    fetchData().then(setData);",
        "  }, []);",
        "",
        "  return (",
        "    <ScrollArea className=\"h-[400px] w-full\">",
        "      {data.map((item, index) => (",
        "        <div key={index} className=\"p-2\">",
        "          {item.name}",
        "        </div>",
        "      ))}",
        "    </ScrollArea>",
        "  );",
        "}",
        "",
        "export default MyComponent;"
      ];

      let displayLines = codeLines;
      if (args.contentLength === 'short') displayLines = codeLines.slice(0, 8);
      else if (args.contentLength === 'medium') displayLines = codeLines.slice(0, 15);
      else if (args.contentLength === 'very-long') displayLines = [...codeLines, ...codeLines, ...codeLines];

      return (
        <pre className="text-sm">
          <code>
            {displayLines.map((line, index) => (
              <div key={index} className="leading-5">
                <span className="text-muted-foreground mr-4 select-none">
                  {String(index + 1).padStart(2, ' ')}
                </span>
                {line}
              </div>
            ))}
          </code>
        </pre>
      );
    };

    const generateMixedContent = () => (
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Introduction</h3>
          <p className="text-sm text-muted-foreground">{generateTextContent()}</p>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold mb-2">Features</h3>
          <div className="space-y-1">
            {generateListContent().slice(0, 8)}
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold mb-2">Code Example</h3>
          {generateCodeContent()}
        </div>
      </div>
    );

    const renderContent = () => {
      switch (args.contentType) {
        case 'list':
          return generateListContent();
        case 'code':
          return generateCodeContent();
        case 'mixed':
          return generateMixedContent();
        default:
          return <p className="text-sm leading-6">{generateTextContent()}</p>;
      }
    };

    const containerStyle = {
      height: args.height,
      maxWidth: args.width,
    };

    const scrollAreaProps: any = {
      type: args.type,
      scrollHideDelay: args.scrollHideDelay,
    };

    return (
      <div className="space-y-4">
        <ScrollArea
          className={`${getRadiusClass()} ${getBorderClass()} ${getPaddingClass()}`}
          style={containerStyle}
          role="region"
          aria-label="Scrollable content area"
          {...scrollAreaProps}
        >
          <div tabIndex={0}>
            {renderContent()}
            {args.orientation === 'horizontal' && (
              <ScrollBar orientation="horizontal" />
            )}
            {args.orientation === 'both' && (
              <ScrollBar orientation="horizontal" />
            )}
          </div>
        </ScrollArea>

        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimensions: {args.width} × {args.height}</p>
          <p>Scrollbar: {args.type} (delay: {args.scrollHideDelay}ms)</p>
          <p>Content: {args.contentType} ({args.contentLength})</p>
        </div>
      </div>
    );
  },
};

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import { ScrollArea } from "@c4/reactui";
import { Separator } from "@c4/reactui";

export default function DefaultScrollArea() {
  const versions = [
    "v1.2.0-beta.43",
    "v1.2.0-beta.42",
    "v1.2.0-beta.41",
    "v1.2.0-beta.40",
    "v1.2.0-beta.39"
  ];

  return (
    <ScrollArea className="h-72 w-48 rounded-md border" role="region" aria-label="Scrollable tags list">
      <div className="p-4" tabIndex={0}>
        <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
        {versions.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}
`,
      },
      description: {
        story: 'Basic vertical scroll area with list content and separators. Perfect for displaying long lists or version history.'
      }
    }
  },
  render: () => {
    const versions = [
      "v1.2.0-beta.43",
      "v1.2.0-beta.42", 
      "v1.2.0-beta.41",
      "v1.2.0-beta.40",
      "v1.2.0-beta.39",
      "v1.2.0-beta.38",
      "v1.2.0-beta.37",
      "v1.2.0-beta.36",
      "v1.2.0-beta.35",
      "v1.2.0-beta.34",
      "v1.2.0-beta.33",
      "v1.2.0-beta.32",
      "v1.2.0-beta.31",
      "v1.2.0-beta.30",
      "v1.2.0-beta.29",
      "v1.2.0-beta.28",
      "v1.2.0-beta.27",
      "v1.2.0-beta.26",
      "v1.2.0-beta.25",
      "v1.2.0-beta.24"
    ];

    return (
       <ScrollArea className="h-72 w-48 rounded-md border" role="region" aria-label="Scrollable versions list">
      <div className="p-4" tabIndex={0}>
        <h4 className="mb-4 text-sm leading-none font-medium">Versions</h4>
        {versions.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
    );
  }
};

export const HorizontalGallery: Story = {
  parameters: {
    docs: {
      source: {
        code: `import * as React from "react";
import { ScrollArea, ScrollBar } from "@c4/reactui";

export default function HorizontalGallery() {
  const images = [
    { id: 1, artist: "Ornella Binni", src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80", alt: "Landscape 1" },
    { id: 2, artist: "Tom Byrom", src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80", alt: "Landscape 2" },
    { id: 3, artist: "Vladimir Malyavko", src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80", alt: "Landscape 3" },
    { id: 4, artist: "Sarah Chen", src: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?auto=format&fit=crop&w=300&q=80", alt: "Landscape 4" },
    { id: 5, artist: "Maria Garcia", src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80", alt: "Landscape 5" },
  ];

  return (
    <ScrollArea className="w-full max-w-[343px] lg:max-w-96 rounded-md border whitespace-nowrap" role="region" aria-label="Scrollable gallery of images">
      <div className="flex w-max space-x-2 sm:space-x-3 md:space-x-4 p-2 sm:p-3 md:p-4" tabIndex={0}>
        {images.map((image) => (
          <figure key={image.id} className="shrink-0">
            <div className="overflow-hidden rounded-md">
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[3/4] h-fit w-fit object-cover"
                width={300}
                height={400}
              />
            </div>
            <figcaption className="text-muted-foreground pt-2 text-xs">
              Photo by{" "}
              <span className="text-foreground font-semibold">
                {image.artist}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" className="[&_[data-slot=scroll-area-thumb]]:bg-border-alt" />
    </ScrollArea>
  );
}
`,
      },
      description: {
        story: 'Mobile-responsive horizontal scrolling image gallery. Adapts spacing and padding across breakpoints (mobile, tablet, desktop). Use `w-max` on flex container and `whitespace-nowrap` on ScrollArea to prevent wrapping.'
      }
    }
  },
  render: () => {
    const images = [
      { id: 1, artist: "Ornella Binni", src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80", alt: "Landscape 1" },
      { id: 2, artist: "Tom Byrom", src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80", alt: "Landscape 2" },
      { id: 3, artist: "Vladimir Malyavko", src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80", alt: "Landscape 3" },
      { id: 4, artist: "Sarah Chen", src: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?auto=format&fit=crop&w=300&q=80", alt: "Landscape 4" },
      { id: 5, artist: "Maria Garcia", src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80", alt: "Landscape 5" },
    ];

    return (
      <ScrollArea className="w-full max-w-[343px] lg:max-w-96 rounded-md border whitespace-nowrap" role="region" aria-label="Scrollable gallery of images">
        <div className="flex w-max space-x-2 sm:space-x-3 md:space-x-4 p-2 sm:p-3 md:p-4" tabIndex={0}>
          {images.map((image) => (
            <figure key={image.id} className="shrink-0">
              <div className="overflow-hidden rounded-md">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[3/4] h-fit w-fit object-cover"
                  width={300}
                  height={400}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `data:image/svg+xml;base64,${btoa(`
                      <svg width="300" height="400" xmlns="http://www.w3.org/2000/svg">
                        <rect width="100%" height="100%" fill="#f3f4f6"/>
                        <text x="50%" y="50%" font-family="Arial" font-size="16" fill="#6b7280" text-anchor="middle" dy=".3em">
                          ${image.alt}
                        </text>
                      </svg>
                    `)}`;
                  }}
                />
              </div>
              <figcaption className="text-muted-foreground pt-2 text-xs">
                Photo by{" "}
                <span className="text-foreground font-semibold">
                  {image.artist}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="[&_[data-slot=scroll-area-thumb]]:bg-border-alt" />
      </ScrollArea>
    );
  }
};
