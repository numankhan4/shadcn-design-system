import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea, ScrollBar } from "../../../components/ui/scroll-area";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Label } from "../../../components/ui/label";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import { MessageSquareIcon, Code2Icon, UsersIcon, FileTextIcon, ImageIcon , SettingsIcon } from "@c4/icons/lucide-icon";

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
      description: 'Container width - explicit width required for proper scrolling',
      name: 'Width',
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
      width: args.width,
    };

    const scrollAreaProps: any = {
      type: args.type,
      scrollHideDelay: args.scrollHideDelay,
    };

    return (
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimensions: {args.width} × {args.height}</p>
          <p>Scrollbar: {args.type} (delay: {args.scrollHideDelay}ms)</p>
          <p>Content: {args.contentType} ({args.contentLength})</p>
        </div>

        <ScrollArea
          className={`${getRadiusClass()} ${getBorderClass()} ${getPaddingClass()}`}
          style={containerStyle}
          {...scrollAreaProps}
        >
          {renderContent()}
          {args.orientation === 'horizontal' && (
            <ScrollBar orientation="horizontal" />
          )}
          {args.orientation === 'both' && (
            <ScrollBar orientation="horizontal" />
          )}
        </ScrollArea>
      </div>
    );
  },
};

export const Default: Story = {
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
      <ScrollArea className="h-[200px] w-[350px] rounded-md border">
        <div className="p-4">
          {versions.map((version, index) => (
            <div
              key={index}
              className="text-sm py-1 hover:bg-muted/50 rounded px-2 -mx-2"
            >
              {version}
            </div>
          ))}
        </div>
      </ScrollArea>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'The default scroll area with a list of version numbers demonstrating vertical scrolling.'
      }
    }
  }
};

export const HorizontalGallery: Story = {
  render: () => {
    const images = [
      { id: 1, src: "https://picsum.photos/300/400?random=1", alt: "Landscape 1" },
      { id: 2, src: "https://picsum.photos/300/400?random=2", alt: "Landscape 2" },
      { id: 3, src: "https://picsum.photos/300/400?random=3", alt: "Landscape 3" },
      { id: 4, src: "https://picsum.photos/300/400?random=4", alt: "Landscape 4" },
      { id: 5, src: "https://picsum.photos/300/400?random=5", alt: "Landscape 5" },
    ];

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ImageIcon className="size-5" />
            <span>Photo Gallery</span>
          </CardTitle>
          <CardDescription>
            Horizontal scrolling image gallery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="w-full whitespace-nowrap rounded-md border">
            <div className="flex w-max space-x-4 p-4">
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
                  <figcaption className="pt-2 text-xs text-muted-foreground">
                    Photo by <span className="font-semibold">Lorem Picsum</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Perfect for image carousels and media galleries with horizontal scrolling.'
      }
    }
  }
};

export const ChatMessages: Story = {
  render: () => {
    const [messages, setMessages] = React.useState([
      { id: 1, user: "Alice", message: "Hey everyone! How's the project going?", time: "10:30 AM", avatar: "A" },
      { id: 2, user: "Bob", message: "Going well! Just finished the authentication module.", time: "10:32 AM", avatar: "B" },
      { id: 3, user: "Charlie", message: "Nice work Bob! I'm working on the UI components now.", time: "10:35 AM", avatar: "C" },
      { id: 4, user: "Alice", message: "Great! Let me know if you need any design feedback.", time: "10:37 AM", avatar: "A" },
      { id: 5, user: "Dana", message: "The database migration is complete. We're ready for testing.", time: "10:40 AM", avatar: "D" },
      { id: 6, user: "Bob", message: "Perfect timing! I'll start integration tests this afternoon.", time: "10:42 AM", avatar: "B" },
      { id: 7, user: "Charlie", message: "I've pushed the latest UI updates to the dev branch.", time: "10:45 AM", avatar: "C" },
      { id: 8, user: "Alice", message: "Reviewing now. The new components look fantastic!", time: "10:48 AM", avatar: "A" },
    ]);

    const [newMessage, setNewMessage] = React.useState("");
    const scrollRef = React.useRef<HTMLDivElement>(null);

    const addMessage = () => {
      if (newMessage.trim()) {
        const message = {
          id: messages.length + 1,
          user: "You",
          message: newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatar: "Y"
        };
        setMessages([...messages, message]);
        setNewMessage("");
        
        setTimeout(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
          }
        }, 100);
      }
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquareIcon className="size-5" />
            <span>Team Chat</span>
          </CardTitle>
          <CardDescription>
            Scrollable message history
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ScrollArea className="h-[300px] pr-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="flex space-x-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">{msg.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{msg.user}</span>
                      <span className="text-xs text-muted-foreground">{msg.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addMessage()}
              className="flex-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button onClick={addMessage} size="sm">
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Scrollable message history that stays manageable with auto-scroll functionality.'
      }
    }
  }
};

export const ScrollbarTypes: Story = {
  render: () => {
    const sampleText = "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester. And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop.";

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Hover (Default)</CardTitle>
            <CardDescription>Scrollbar appears on hover</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[150px] rounded-md border p-4" type="hover">
              <p className="text-sm">{sampleText}</p>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Always Visible</CardTitle>
            <CardDescription>Scrollbar always visible</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[150px] rounded-md border p-4" type="always">
              <p className="text-sm">{sampleText}</p>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Auto</CardTitle>
            <CardDescription>Browser default behavior</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[150px] rounded-md border p-4" type="auto">
              <p className="text-sm">{sampleText}</p>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Scroll</CardTitle>
            <CardDescription>Visible while scrolling</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[150px] rounded-md border p-4" type="scroll">
              <p className="text-sm">{sampleText}</p>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Different scrollbar visibility types: hover, always, auto, and scroll-based visibility.'
      }
    }
  }
};