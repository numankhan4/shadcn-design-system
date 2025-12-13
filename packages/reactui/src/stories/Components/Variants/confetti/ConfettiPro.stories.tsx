/**
 * @file ConfettiPro.stories.tsx
 * @description Self-contained confetti button component stories
 */

import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { ConfettiPro } from '../../../../components/variants/confetti/confetti-pro';
import { Button } from '../../../../components/ui/Button';
import confetti from 'canvas-confetti';
import { FallingFromTopButton } from '../../../../../../component-variants/components/confetti/confetti-pro';

const meta: Meta = {
  title: "Variants/ConfettiPro",
  component: ConfettiPro,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    visualTest: {
      disable: true, // Disable visual testing for animated confetti component
    },
    docs: {
      description: {
        component: `
The ConfettiPro component creates an animated particle effect using canvas-confetti library. Perfect for celebrations, achievements, or any joyful interactions.

## Features

- **High Performance**: Uses canvas rendering with Web Workers for smooth animations
- **Self-Contained**: All logic and utilities included in a single component file
- **Customizable Colors**: Array of color strings in HEX format
- **Multiple Shapes**: Square, circle, and star particles
- **Emoji Support**: Use emoji characters as confetti particles
- **Physics Simulation**: Realistic gravity, velocity, spread, and drift effects
- **Multiple Effects**: Fireworks, side cannons, random directions, stars, custom shapes, emoji shapes
- **Accessibility**: Respects reduced motion preferences
- **useConfetti Hook**: Programmatic control with custom component integration
- **Size Variants**: xs, sm, md, lg button sizes
- **Button Variants**: All standard button variants supported

## Usage

\`\`\`tsx
import { ConfettiPro } from "@c4/reactui";

// Basic usage
<ConfettiPro>Confetti 🎉</ConfettiPro>

// With custom options
<ConfettiPro
  options={{
    particleCount: 100,
    spread: 70,
    origin: { x: 0.5, y: 0.6 }
  }}
>
  Custom Confetti
</ConfettiPro>

// Using the hook for custom implementations
const { fire, canvasRef } = useConfetti({
  options: { particleCount: 50 }
});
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
        <ConfettiPro>Confetti 🎉</ConfettiPro>
      </div>
    </div>
  );
};

const RandomDirectionStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro
          options={{
            get angle() {
              return Math.random() * 360;
            },
          }}
        >
          Random Confetti 🎉
        </ConfettiPro>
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

const StarsStory: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro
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
        </ConfettiPro>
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
        <ConfettiPro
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
        </ConfettiPro>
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
import { ConfettiPro } from "@c4/reactui";

export default function BasicConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro>Confetti 🎉</ConfettiPro>
      </div>
    </div>
  );
}`,
      },
    },
  },
};



export const FallingFromTop: Story = {
  render: () => (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <FallingFromTopButton
          duration={2000}
          particleCount={5}
          colors={['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1']}
          shapes={['square', 'circle']}
        >
          Trigger Falling Confetti ⬇️
        </FallingFromTopButton>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Confetti falls from the top of the screen with gravity, creating a rain-like effect with particles dropping downward continuously. Uses the FallingFromTopButton component.',
      },
      source: {
        code: `import * as React from "react";
import { FallingFromTopButton } from "@c4/reactui";

export default function FallingFromTopConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <FallingFromTopButton
          duration={2000}
          particleCount={5}
          colors={['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1']}
          shapes={['square', 'circle']}
        >
          Trigger Falling Confetti ⬇️
        </FallingFromTopButton>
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
import { ConfettiPro } from "@c4/reactui";

export default function RandomDirectionConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro
          options={{
            get angle() {
              return Math.random() * 360;
            },
          }}
        >
          Random Confetti 🎉
        </ConfettiPro>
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
import { ConfettiPro } from "@c4/reactui";

export default function StarsConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro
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
        </ConfettiPro>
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
import { ConfettiPro } from "@c4/reactui";

export default function EmojiConfetti() {
  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <ConfettiPro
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
        </ConfettiPro>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

const RealWorldExampleStory: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="relative min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {!formSubmitted ? (
          <div className="bg-card border rounded-lg shadow-lg p-6 space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold">Contact Us</h2>
              <p className="text-sm text-muted-foreground">
                Fill out the form below and we'll get back to you soon.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                  placeholder="Enter your name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md bg-background min-h-[100px]"
                  placeholder="Enter your message"
                  required
                />
              </div>
              
              <ConfettiPro
                variant="default"
                className="w-full"
                options={{
                  particleCount: 100,
                  spread: 70,
                }}
                onClick={handleSubmit}
              >
                Submit Message
              </ConfettiPro>
            </form>
          </div>
        ) : (
          <div className="bg-card border rounded-lg shadow-lg p-8 text-center space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
              Success! 🎉
            </h3>
            <p className="text-muted-foreground">
              Your message has been sent successfully. We'll get back to you soon!
            </p>
            <p className="text-sm text-muted-foreground">
              Form will reset in a moment...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const RealWorldExample: Story = {
  render: () => <RealWorldExampleStory />,
  parameters: {
    docs: {
      description: {
        story: 'Real-world example: A contact form that triggers confetti celebration when submitted successfully. This is the most common use case - celebrating user actions like form submissions, purchases, achievements, or successful operations.',
      },
      source: {
        code: `import * as React from "react";
import { ConfettiPro } from "@c4/reactui";

export default function ContactFormWithConfetti() {
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {!formSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Name"
            required
          />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Email"
            required
          />
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Message"
            required
          />
          
          <ConfettiPro
            variant="default"
            className="w-full"
            options={{
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 }
            }}
            onClick={handleSubmit}
          >
            Submit Message
          </ConfettiPro>
        </form>
      ) : (
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-green-600">Success! 🎉</h3>
          <p>Your message has been sent successfully!</p>
        </div>
      )}
    </div>
  );
}`,
      },
    },
  },
};
