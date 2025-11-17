/**
 * @file Confetti.stories.tsx
 * @description Confetti component stories
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Confetti, ConfettiButton } from "../../../components/custom/confetti";
import { Button } from "../../../components/ui/Button";
import confetti from "canvas-confetti";

const meta: Meta = {
  title: "Components/Custom/Confetti",
  component: Confetti,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    visualTest: {
      disable: true, // Disable visual testing for animated confetti component
    },
    docs: {
      description: {
        component: `
The Confetti component creates an animated particle effect using canvas-confetti library. Perfect for celebrations, achievements, or any joyful interactions.

## Features

- **High Performance**: Uses canvas rendering with Web Workers for smooth animations
- **Magic UI Compatible**: Same API and behavior as the official Magic UI confetti
- **Customizable Colors**: Array of color strings in HEX format
- **Multiple Shapes**: Square, circle, and star particles
- **Emoji Support**: Use emoji characters as confetti particles
- **Physics Simulation**: Realistic gravity, velocity, spread, and drift effects
- **Multiple Effects**: Fireworks, side cannons, random directions, stars, custom shapes, emoji shapes
- **Accessibility**: Respects reduced motion preferences
- **useConfetti Hook**: Programmatic control with auto-trigger options
- **ConfettiButton**: Built-in button component with confetti effects

## Usage

\`\`\`tsx
import { Confetti, useConfetti } from "@c4/reactui";

// Basic usage with ref
const confettiRef = useRef<ConfettiRef>(null);
<Confetti ref={confettiRef} />
<Button onClick={() => confettiRef.current?.fire({})}>Celebrate!</Button>

// With custom options
<Confetti
  ref={confettiRef}
  options={{
    particleCount: 100,
    spread: 70,
    origin: { x: 0.5, y: 0.6 }
  }}
/>

// Using the hook
const { ref, fire } = useConfetti();
<Button onClick={() => fire()}>Celebrate!</Button>
<Confetti ref={ref} />

// Button with built-in confetti
<ConfettiButton options={{ particleCount: 50 }}>
  Click me!
</ConfettiButton>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// ============================================================================
// Story Components
// ============================================================================

const BasicStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
         <ConfettiButton>Confetti 🎉</ConfettiButton>
      </div>
    </div>
  );
};

const RandomDirectionStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            get angle() {
              return Math.random() * 360;
            },
          }}
        >
          Random Confetti 🎉
        </ConfettiButton>
      </div>
    </div>
  );
};

const FireworksStory: React.FC = () => {
  const handleClick = React.useCallback(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = globalThis.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Fireworks 🎆</Button>
      </div>
    </div>
  );
};

const SideCannonsStory: React.FC = () => {
  const handleClick = React.useCallback(() => {
    const end = Date.now() + 3 * 1000; // 3 seconds
    const colors = ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'];

    const frame = () => {
      if (Date.now() > end) return;

      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });

      requestAnimationFrame(frame);
    };

    frame();
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Side Cannons 🎯</Button>
      </div>
    </div>
  );
};

const   StarsStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            particleCount: 80,
            spread: 360,
            ticks: 100,
            gravity: 0.1,
            decay: 0.96,
            startVelocity: 25,
            colors: ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'],
            shapes: ["star", "circle"],
            scalar: 1.5,
          }}
        >
          Trigger Stars ⭐
        </ConfettiButton>
      </div>
    </div>
  );
};

const CustomShapesStory: React.FC = () => {
  const handleClick = React.useCallback(() => {
    const scalar = 2;
    const triangle = confetti.shapeFromPath({
      path: "M0 10 L5 0 L10 10z",
    });
    const square = confetti.shapeFromPath({
      path: "M0 0 L10 0 L10 10 L0 10 Z",
    });
    const coin = confetti.shapeFromPath({
      path: "M5 0 A5 5 0 1 0 5 10 A5 5 0 1 0 5 0 Z",
    });
    const tree = confetti.shapeFromPath({
      path: "M5 0 L10 10 L0 10 Z",
    });

    const defaults = {
      spread: 360,
      ticks: 60,
      gravity: 0,
      decay: 0.96,
      startVelocity: 20,
      shapes: [triangle, square, coin, tree],
      scalar,
    };

    const shoot = () => {
      confetti({
        ...defaults,
        particleCount: 30,
      });

      confetti({
        ...defaults,
        particleCount: 5,
      });

      confetti({
        ...defaults,
        particleCount: 15,
        scalar: scalar / 2,
        shapes: ["circle"],
      });
    };

    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Custom Shapes 🎨</Button>
      </div>
    </div>
  );
};

const EmojiStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            particleCount: 50,
            spread: 360,
            ticks: 60,
            gravity: 0,
            decay: 0.96,
            startVelocity: 20,
            shapes: ["🦄", "🎉", "✨", "💫"],
            scalar: 2,
          }}
        >
          Trigger Emoji 🎉
        </ConfettiButton>
      </div>
    </div>
  );
};

// ============================================================================
// Story Exports
// ============================================================================

export const Basic: Story = {
  render: () => <BasicStory />,
  parameters: {
    docs: {
      description: {
        story: 'Simple confetti button that triggers a basic celebration effect when clicked.',
      },
      source: {
        code: `import * as React from "react";
import { ConfettiButton } from "@c4/reactui";

export default function BasicConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton>Confetti 🎉</ConfettiButton>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const RandomDirection: Story = {
  render: () => <RandomDirectionStory />,
  parameters: {
    docs: {
      description: {
        story: 'Confetti that launches in completely random directions using a getter function for the angle property.',
      },
      source: {
        code: `import * as React from "react";
import { ConfettiButton } from "@c4/reactui";

export default function RandomDirectionConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            get angle() {
              return Math.random() * 360;
            },
          }}
        >
          Random Confetti 🎉
        </ConfettiButton>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Fireworks: Story = {
  render: () => <FireworksStory />,
  parameters: {
    docs: {
      description: {
        story: 'Fireworks-style confetti animation that bursts from multiple origins over 5 seconds with decreasing intensity.',
      },
      source: {
        code: `import * as React from "react";
import { Button } from "@c4/reactui";
import confetti from "canvas-confetti";

export default function FireworksConfetti() {
  const handleClick = React.useCallback(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = globalThis.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Fireworks 🎆</Button>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const SideCannons: Story = {
  render: () => <SideCannonsStory />,
  parameters: {
    docs: {
      description: {
        story: 'Side cannons that fire confetti streams from left and right edges, crossing the screen with custom colors.',
      },
      source: {
        code: `import * as React from "react";
import { Button } from "@c4/reactui";
import confetti from "canvas-confetti";

export default function SideCannonsConfetti() {
  const handleClick = React.useCallback(() => {
    const end = Date.now() + 3 * 1000; // 3 seconds
    const colors = ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'];

    const frame = () => {
      if (Date.now() > end) return;

      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });

      requestAnimationFrame(frame);
    };

    frame();
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Side Cannons 🎯</Button>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Stars: Story = {
  render: () => <StarsStory />,
  parameters: {
    docs: {
      description: {
        story: 'Beautiful floating star-shaped confetti with golden colors and mixed star/circle particles for a magical celebration effect.',
      },
      source: {
        code: `import * as React from "react";
import { ConfettiButton } from "@c4/reactui";

export default function StarsConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            particleCount: 80,
            spread: 360,
            ticks: 100,
            gravity: 0.1,
            decay: 0.96,
            startVelocity: 25,
            colors: ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'],
            shapes: ["star", "circle"],
            scalar: 1.5,
          }}
        >
          Trigger Stars ⭐
        </ConfettiButton>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const CustomShapes: Story = {
  render: () => <CustomShapesStory />,
  parameters: {
    docs: {
      description: {
        story: 'Custom geometric shapes created with SVG paths - triangles, squares, coins, and trees floating with zero gravity.',
      },
      source: {
        code: `import * as React from "react";
import { Button } from "@c4/reactui";
import confetti from "canvas-confetti";

export default function CustomShapesConfetti() {
  const handleClick = React.useCallback(() => {
    const scalar = 2;
    const triangle = confetti.shapeFromPath({
      path: "M0 10 L5 0 L10 10z",
    });
    const square = confetti.shapeFromPath({
      path: "M0 0 L10 0 L10 10 L0 10 Z",
    });
    const coin = confetti.shapeFromPath({
      path: "M5 0 A5 5 0 1 0 5 10 A5 5 0 1 0 5 0 Z",
    });
    const tree = confetti.shapeFromPath({
      path: "M5 0 L10 10 L0 10 Z",
    });

    const defaults = {
      spread: 360,
      ticks: 60,
      gravity: 0,
      decay: 0.96,
      startVelocity: 20,
      shapes: [triangle, square, coin, tree],
      scalar,
    };

    const shoot = () => {
      confetti({
        ...defaults,
        particleCount: 30,
      });

      confetti({
        ...defaults,
        particleCount: 5,
      });

      confetti({
        ...defaults,
        particleCount: 15,
        scalar: scalar / 2,
        shapes: ["circle"],
      });
    };

    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  }, []);

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <Button onClick={handleClick}>Trigger Custom Shapes 🎨</Button>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Emoji: Story = {
  render: () => <EmojiStory />,
  parameters: {
    docs: {
      description: {
        story: 'Emoji-based confetti with unicorns, celebration symbols, and sparkles floating with zero gravity for a fun, magical effect.',
      },
      source: {
        code: `import * as React from "react";
import { ConfettiButton } from "@c4/reactui";

export default function EmojiConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiButton
          options={{
            particleCount: 50,
            spread: 360,
            ticks: 60,
            gravity: 0,
            decay: 0.96,
            startVelocity: 20,
            shapes: ["🦄", "🎉", "✨", "💫"],
            scalar: 2,
          }}
        >
          Trigger Emoji 🎉
        </ConfettiButton>
      </div>
    </div>
  );
}`,
      },
    },
  },
};