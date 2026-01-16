import * as React from "react";
import { expect, userEvent } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@c4/reactui/components/ui/carousel";
import { Card, CardContent } from "@c4/reactui/components/ui/card";

/**
 * A carousel with motion and swipe built using Embla.
 */
const meta: Meta<typeof Carousel> = {
  title: "Components/Basic/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: 'A carousel with motion and swipe built using Embla Carousel. Supports touch gestures, keyboard navigation, and various configurations.'
      }
    },
  },
} satisfies Meta<typeof Carousel>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the carousel.
 */
export const Default: Story = {
  render: () => (
    <Carousel className="w-full max-w-xs md:max-w-[350px]">
      <CarouselContent className="!ml-0">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="p-2">
            <Card className="h-[374px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  ),
  parameters: {
    docs: {
      description: {
        story: 'A basic carousel showcasing 5 slides with navigation controls. Each card is 326x374px with 14px border radius.'
      },
      source: {
        code: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

export default function CarouselDemo() {
  return (
    <Carousel className="w-full max-w-xs max-w-[350px]">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index}>
            <Card className="h-[374px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-4xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  );
}`
      }
    }
  }
};

/**
 * Carousel with 2 cards per view.
 */
export const TwoCards: Story = {
  render: () => (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-xs md:max-w-[382px]"
    >
      <CarouselContent className="!ml-0">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/2 p-1">
            <Card className="h-[227px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-3xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Carousel showing 2 cards at a time. Each card is 179x227px with 12px spacing between cards and 14px border radius.'
      },
      source: {
        code: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

export default function CarouselTwoCards() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-xs max-w-[382px]"
    >
      <CarouselContent className="-ml-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pl-3 basis-1/2">
            <Card className="h-[227px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-3xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  );
}`
      }
    }
  }
};

/**
 * Use the `basis` utility class to change the size of the carousel items.
 */
export const Sizes: Story = {
  render: () => (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-xs md:max-w-[375px]"
    >
      <CarouselContent className="!ml-0">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="basis-1/3 p-1">
            <Card className="h-[157px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-2xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Carousel showing 3 cards at a time. Each card is 109x157px with 24px spacing between cards and 14px border radius.'
      },
      source: {
        code: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

export default function CarouselThreeCards() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-xs max-w-[375px]"
    >
      <CarouselContent className="-ml-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="pl-6 basis-1/3">
            <Card className="h-[157px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
              <CardContent className="flex aspect-square items-center justify-center p-6 h-full">
                <span className="text-2xl font-semibold">{index + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  );
}`
      }
    }
  }
};

/**
 * Custom spacing between carousel items using padding utilities.
 */
export const Spacing: Story = {
  render: () => (
    <Carousel className="w-full max-w-xs max-w-sm">
      <CarouselContent className="!ml-0">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-2 pr-2">
            <div className="p-2">
              <Card className="h-[157px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-2xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Set custom spacing between items using pl-[VALUE] on CarouselItem and -ml-[VALUE] on CarouselContent.'
      }
    }
  }
};

/**
 * Vertical orientation carousel example.
 */
export const Orientation: Story = {
  render: () => (
    <div className="py-4">
      <Carousel
        opts={{
          align: "start",
        }}
        orientation="vertical"
        className="w-full max-w-xs max-w-xs"
      >
        <CarouselContent className="-mt-1 h-[300px]">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="pt-1 md:basis-1/2">
              <div className="p-2">
                <Card className="w-[110px] rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
                  <CardContent className="flex aspect-square items-center justify-center p-6 px-6">
                    <span className="text-3xl font-semibold">{index + 1}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
        <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      </Carousel>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Use the orientation prop to create a vertical carousel. Set orientation="vertical" on the Carousel component.'
      }
    }
  }
};

/**
 * Carousel with various options like align and loop.
 */
export const Options: Story = {
  render: () => (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full max-w-xs max-w-xs"
    >
      <CarouselContent className="!ml-0">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index}>
            <div className="p-2">
              <Card className=" rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
    </Carousel>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Pass options to the carousel using the opts prop. This example enables loop mode and sets alignment to start. See Embla Carousel docs for all available options.'
      }
    }
  }
};

/**
 * Using the Carousel API to track current slide.
 */
export const API: Story = {
  render: () => {
    const [api, setApi] = React.useState<CarouselApi>();
    const [current, setCurrent] = React.useState(0);
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      if (!api) {
        return;
      }

      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);

      api.on("select", () => {
        setCurrent(api.selectedScrollSnap() + 1);
      });
    }, [api]);

    return (
      <div className="mx-auto max-w-xs">
        <Carousel setApi={setApi} className="w-full max-w-xs max-w-xs">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{index + 1}</span>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
          <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
        </Carousel>
        <div className="py-2 text-center text-sm text-muted-foreground">
          Slide {current} of {count}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Use setApi prop to get an instance of the carousel API. Track current slide index and total count using the API methods.'
      }
    }
  }
};

/**
 * Listen to carousel events using the API instance.
 */
export const Events: Story = {
  render: () => {
    const [api, setApi] = React.useState<CarouselApi>();
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    React.useEffect(() => {
      if (!api) {
        return;
      }

      api.on("select", () => {
        setSelectedIndex(api.selectedScrollSnap());
        console.log("Slide changed to:", api.selectedScrollSnap());
      });
    }, [api]);

    return (
      <div className="mx-auto max-w-xs">
        <Carousel setApi={setApi} className="w-full max-w-xs max-w-xs">
          <CarouselContent className="!ml-0">
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index}>
                <div className="p-2">
                  <Card className=" rounded-[14px] border-[var(--border)] [box-shadow:var(--shadow-default-sm)]">
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <span className="text-4xl font-semibold">{index + 1}</span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
              ))}
          </CarouselContent>
          <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
          <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
        </Carousel>
        <div className="py-2 text-center text-sm text-muted-foreground">
          Current slide index: {selectedIndex}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Listen to carousel events like "select" using the API instance. See Embla Carousel docs for all available events.'
      }
    }
  }
};

/**
 * Carousel with plugins support.
 * Note: To use plugins like Autoplay, install embla-carousel-autoplay:
 * pnpm add embla-carousel-autoplay
 */
// export const Plugins: Story = {
//   render: () => {
//     // Example with Autoplay plugin (requires embla-carousel-autoplay package):
//     // import Autoplay from "embla-carousel-autoplay"
//     // const plugin = React.useRef(Autoplay({ delay: 2000, stopOnInteraction: true }))
    
//     return (
//       <Carousel
//         // plugins={[plugin.current]}
//         className="w-full max-w-xs max-w-xs"
//         // onMouseEnter={plugin.current.stop}
//         // onMouseLeave={plugin.current.reset}
//       >
//         <CarouselContent>
//           {Array.from({ length: 5 }).map((_, index) => (
//             <CarouselItem key={index}>
//               <div className="p-2">
//                 <Card>
//                   <CardContent className="flex aspect-square items-center justify-center p-6">
//                     <span className="text-4xl font-semibold">{index + 1}</span>
//                   </CardContent>
//                 </Card>
//               </div>
//             </CarouselItem>
//           ))}
//         </CarouselContent>
      // <CarouselPrevious className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
      // <CarouselNext className=" bg-background !border-border dark:!border-border text-[var(--foreground)] hover:text-[var(--accent-foreground)] " />
//       </Carousel>
//     );
//   },
//   parameters: {
//     docs: {
//       description: {
//         story: 'Add plugins like Autoplay to the carousel using the plugins prop. Install embla-carousel-autoplay to enable autoplay functionality. See Embla Carousel docs for all available plugins.'
//       }
//     }
//   }
// };

export const ShouldNavigate: Story = {
  name: "when clicking next/previous buttons, should navigate through slides",
  tags: ["!dev", "!autodocs"],
  render: () => (
    <Carousel className="w-full max-w-xs">
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvas, step }) => {
    const slides = await canvas.findAllByRole("group");
    expect(slides).toHaveLength(5);
    const nextBtn = await canvas.findByRole("button", { name: /next/i });
    const prevBtn = await canvas.findByRole("button", {
      name: /previous/i,
    });

    await step("navigate to the last slide", async () => {
      for (let i = 0; i < slides.length - 1; i++) {
        await userEvent.click(nextBtn);
      }
    });

    await step("navigate back to the first slide", async () => {
      for (let i = slides.length - 1; i > 0; i--) {
        await userEvent.click(prevBtn);
      }
    });
  },
};
