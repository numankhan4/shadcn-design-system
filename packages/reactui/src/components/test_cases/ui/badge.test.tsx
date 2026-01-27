import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge } from '../../ui/badge';

describe('Badge Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<Badge />);
      const badge = container.querySelector('[data-slot="badge"]');
      expect(badge).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(<Badge>Badge Text</Badge>);
      expect(screen.getByText('Badge Text')).toBeInTheDocument();
    });

    it('renders as a span element by default', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge.tagName).toBe('SPAN');
    });

    it('has correct data-slot attribute', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-slot', 'badge');
    });

    it('applies default styling classes', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('inline-flex');
      expect(badge).toHaveClass('items-center');
      expect(badge).toHaveClass('justify-center');
      expect(badge).toHaveClass('rounded-md');
      expect(badge).toHaveClass('border');
      expect(badge).toHaveClass('px-2');
      expect(badge).toHaveClass('py-0.5');
      expect(badge).toHaveClass('text-xs');
      expect(badge).toHaveClass('font-medium');
    });

    it('renders with multiple children', () => {
      render(
        <Badge>
          <span>Icon</span>
          Text
        </Badge>
      );
      expect(screen.getByText('Icon')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies default variant classes', () => {
      render(<Badge variant="default" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('border-transparent');
      expect(badge).toHaveClass('bg-primary');
      expect(badge).toHaveClass('text-primary-foreground');
    });

    it('applies secondary variant classes', () => {
      render(<Badge variant="secondary" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('border-transparent');
      expect(badge).toHaveClass('bg-opacity-secondary-30');
      expect(badge).toHaveClass('text-secondary-foreground');
    });

    it('applies destructive variant classes', () => {
      render(<Badge variant="destructive" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('border-transparent');
      expect(badge).toHaveClass('bg-destructive');
      expect(badge).toHaveClass('text-white');
    });

    it('applies outline variant classes', () => {
      render(<Badge variant="outline" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('text-foreground');
    });

    it('defaults to default variant when no variant specified', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('bg-primary');
      expect(badge).toHaveClass('text-primary-foreground');
    });

    it('renders all variants with content', () => {
      const { rerender } = render(<Badge variant="default">Default</Badge>);
      expect(screen.getByText('Default')).toBeInTheDocument();

      rerender(<Badge variant="secondary">Secondary</Badge>);
      expect(screen.getByText('Secondary')).toBeInTheDocument();

      rerender(<Badge variant="destructive">Destructive</Badge>);
      expect(screen.getByText('Destructive')).toBeInTheDocument();

      rerender(<Badge variant="outline">Outline</Badge>);
      expect(screen.getByText('Outline')).toBeInTheDocument();
    });
  });

  describe('asChild Prop', () => {
    it('renders as span by default (asChild=false)', () => {
      render(<Badge data-testid="badge">Badge</Badge>);
      const badge = screen.getByTestId('badge');
      expect(badge.tagName).toBe('SPAN');
    });

    it('uses Slot when asChild=true', () => {
      render(
        <Badge asChild data-testid="badge">
          <button>Button Badge</button>
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      expect(badge.tagName).toBe('BUTTON');
      expect(badge).toHaveTextContent('Button Badge');
    });

    it('asChild works with anchor tags', () => {
      render(
        <Badge asChild>
          <a href="/test" data-testid="link-badge">
            Link Badge
          </a>
        </Badge>
      );
      const badge = screen.getByTestId('link-badge');
      expect(badge.tagName).toBe('A');
      expect(badge).toHaveAttribute('href', '/test');
    });

    it('asChild preserves all props', () => {
      render(
        <Badge asChild variant="destructive">
          <button data-testid="badge" type="submit" disabled>
            Submit
          </button>
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('type', 'submit');
      expect(badge).toBeDisabled();
      expect(badge).toHaveClass('bg-destructive');
    });
  });

  describe('Custom Styling', () => {
    it('merges custom className', () => {
      render(<Badge className="custom-badge-class" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('custom-badge-class');
      expect(badge).toHaveClass('bg-primary'); // Still has default classes
    });

    it('applies custom background color', () => {
      render(<Badge className="bg-blue-500" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('bg-blue-500');
    });

    it('applies custom text color', () => {
      render(<Badge className="text-yellow-500" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('text-yellow-500');
    });

    it('applies custom border radius', () => {
      render(<Badge className="rounded-full" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('rounded-full');
    });

    it('applies custom padding', () => {
      render(<Badge className="px-4 py-2" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('px-4');
      expect(badge).toHaveClass('py-2');
    });

    it('applies custom size classes', () => {
      render(<Badge className="h-8 px-3" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('h-8');
      expect(badge).toHaveClass('px-3');
    });
  });

  describe('HTML Attributes', () => {
    it('accepts and applies standard span attributes', () => {
      render(
        <Badge
          data-testid="badge"
          id="test-badge"
          title="Test Badge"
          aria-label="Badge Label"
        />
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('id', 'test-badge');
      expect(badge).toHaveAttribute('title', 'Test Badge');
      expect(badge).toHaveAttribute('aria-label', 'Badge Label');
    });

    it('accepts onClick handler', () => {
      const handleClick = vi.fn();
      render(
        <Badge data-testid="badge" onClick={handleClick}>
          Clickable
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      badge.click();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('accepts custom data attributes', () => {
      render(
        <Badge
          data-testid="badge"
          data-category="status"
          data-priority="high"
        />
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('data-category', 'status');
      expect(badge).toHaveAttribute('data-priority', 'high');
    });

    it('accepts role attribute', () => {
      render(<Badge data-testid="badge" role="status" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('role', 'status');
    });
  });

  describe('Interactions', () => {
    it('handles click events', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Badge data-testid="badge" onClick={handleClick}>
          Click me
        </Badge>
      );
      
      await user.click(screen.getByTestId('badge'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('can be used as a button with asChild', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Badge asChild>
          <button data-testid="badge" onClick={handleClick}>
            Button Badge
          </button>
        </Badge>
      );
      
      await user.click(screen.getByTestId('badge'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('supports keyboard interaction when used as button', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Badge asChild>
          <button data-testid="badge" onClick={handleClick}>
            Button
          </button>
        </Badge>
      );
      
      const badge = screen.getByTestId('badge');
      badge.focus();
      await user.keyboard('{Enter}');
      
      expect(handleClick).toHaveBeenCalled();
    });

    it('handles hover events with custom handler', async () => {
      const handleMouseEnter = vi.fn();
      const handleMouseLeave = vi.fn();
      const user = userEvent.setup();
      
      render(
        <Badge
          data-testid="badge"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Hover me
        </Badge>
      );
      
      const badge = screen.getByTestId('badge');
      await user.hover(badge);
      expect(handleMouseEnter).toHaveBeenCalled();
      
      await user.unhover(badge);
      expect(handleMouseLeave).toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    it('renders Badge without any children', () => {
      render(<Badge data-testid="badge" />);
      expect(screen.getByTestId('badge')).toBeInTheDocument();
      expect(screen.getByTestId('badge')).toBeEmptyDOMElement();
    });

    it('renders with empty string', () => {
      render(<Badge data-testid="badge"></Badge>);
      expect(screen.getByTestId('badge')).toBeInTheDocument();
      expect(screen.getByTestId('badge')).toBeEmptyDOMElement();
    });

    it('renders with number as children', () => {
      render(<Badge>{99}</Badge>);
      expect(screen.getByText('99')).toBeInTheDocument();
    });

    it('renders with zero', () => {
      render(<Badge>{0}</Badge>);
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('handles very long text', () => {
      const longText = 'This is a very long badge text that might wrap or truncate depending on the styling';
      render(<Badge>{longText}</Badge>);
      expect(screen.getByText(longText)).toBeInTheDocument();
    });

    it('handles special characters', () => {
      render(<Badge>Special &lt;&gt;&amp;"'</Badge>);
      expect(screen.getByText(/Special/)).toBeInTheDocument();
    });

    it('renders with SVG icon', () => {
      render(
        <Badge>
          <svg data-testid="icon">
            <title>Icon</title>
          </svg>
          With Icon
        </Badge>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByText('With Icon')).toBeInTheDocument();
    });

    it('renders with multiple SVG icons', () => {
      render(
        <Badge>
          <svg data-testid="icon-1">
            <title>Icon 1</title>
          </svg>
          Text
          <svg data-testid="icon-2">
            <title>Icon 2</title>
          </svg>
        </Badge>
      );
      expect(screen.getByTestId('icon-1')).toBeInTheDocument();
      expect(screen.getByTestId('icon-2')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('renders multiple badges in a container', () => {
      render(
        <div>
          <Badge data-testid="badge-1">Badge 1</Badge>
          <Badge data-testid="badge-2">Badge 2</Badge>
          <Badge data-testid="badge-3">Badge 3</Badge>
        </div>
      );
      expect(screen.getByTestId('badge-1')).toBeInTheDocument();
      expect(screen.getByTestId('badge-2')).toBeInTheDocument();
      expect(screen.getByTestId('badge-3')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('can be queried by accessible role when used as button', () => {
      render(
        <Badge asChild>
          <button>Button Badge</button>
        </Badge>
      );
      expect(screen.getByRole('button', { name: /button badge/i })).toBeInTheDocument();
    });

    it('supports aria-label', () => {
      render(<Badge aria-label="Status badge" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('aria-label', 'Status badge');
    });

    it('supports aria-describedby', () => {
      render(
        <div>
          <Badge data-testid="badge" aria-describedby="badge-description">
            Status
          </Badge>
          <span id="badge-description">This is a status badge</span>
        </div>
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('aria-describedby', 'badge-description');
    });

    it('supports aria-invalid attribute', () => {
      render(<Badge aria-invalid="true" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('aria-invalid', 'true');
    });

    it('supports role attribute for status indicators', () => {
      render(
        <Badge role="status" aria-live="polite" data-testid="badge">
          3 new messages
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('role', 'status');
      expect(badge).toHaveAttribute('aria-live', 'polite');
    });

    it('supports aria-hidden for decorative badges', () => {
      render(<Badge aria-hidden="true" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('aria-hidden', 'true');
    });

    it('is keyboard focusable when interactive', () => {
      render(
        <Badge asChild>
          <button data-testid="badge">Interactive</button>
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      badge.focus();
      expect(badge).toHaveFocus();
    });

    it('supports tabIndex for custom focus behavior', () => {
      render(
        <Badge data-testid="badge" tabIndex={0}>
          Focusable
        </Badge>
      );
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('SVG Icon Styling', () => {
    it('applies SVG size classes', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('[&>svg]:size-3');
    });

    it('renders with icon and applies icon classes', () => {
      render(
        <Badge data-testid="badge">
          <svg data-testid="icon" className="size-3">
            <title>Icon</title>
          </svg>
          Text
        </Badge>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
  });

  describe('Layout and Positioning', () => {
    it('has inline-flex display', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('inline-flex');
    });

    it('centers items vertically and horizontally', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('items-center');
      expect(badge).toHaveClass('justify-center');
    });

    it('has w-fit class for content width', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('w-fit');
    });

    it('has whitespace-nowrap class', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('whitespace-nowrap');
    });

    it('has shrink-0 class', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('shrink-0');
    });

    it('has gap-1 for spacing between children', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('gap-1');
    });
  });

  describe('Focus Styles', () => {
    it('has focus-visible styles', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('focus-visible:border-ring');
      expect(badge).toHaveClass('focus-visible:ring-ring/50');
      expect(badge).toHaveClass('focus-visible:ring-[3px]');
    });

    it('has transition classes', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('transition-[color,box-shadow]');
    });
  });

  describe('State Styling', () => {
    it('has aria-invalid styling classes', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('aria-invalid:ring-destructive/20');
      expect(badge).toHaveClass('dark:aria-invalid:ring-destructive/40');
      expect(badge).toHaveClass('aria-invalid:border-destructive');
    });

    it('applies overflow-hidden', () => {
      render(<Badge data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('overflow-hidden');
    });
  });

  describe('Composite Patterns', () => {
    it('renders as notification badge with count', () => {
      render(
        <div style={{ position: 'relative' }}>
          <button>Messages</button>
          <Badge
            data-testid="notification"
            className="absolute -top-2 -right-2 h-5 min-w-5 rounded-full px-1"
          >
            3
          </Badge>
        </div>
      );
      expect(screen.getByTestId('notification')).toHaveTextContent('3');
    });

    it('renders as status indicator with color', () => {
      render(
        <Badge variant="outline" className="border-green-200 text-green-800">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          Online
        </Badge>
      );
      expect(screen.getByText('Online')).toBeInTheDocument();
    });

    it('renders with close button', () => {
      const handleClose = vi.fn();
      render(
        <Badge className="gap-0.5">
          Tag
          <button onClick={handleClose} aria-label="Remove" data-testid="close">
            ×
          </button>
        </Badge>
      );
      
      const closeBtn = screen.getByTestId('close');
      closeBtn.click();
      expect(handleClose).toHaveBeenCalled();
    });

    it('renders as tag filter', () => {
      render(
        <div className="flex gap-2">
          <Badge variant="outline">React</Badge>
          <Badge variant="outline">TypeScript</Badge>
          <Badge variant="outline">Tailwind</Badge>
        </div>
      );
      expect(screen.getByText('React')).toBeInTheDocument();
      expect(screen.getByText('TypeScript')).toBeInTheDocument();
      expect(screen.getByText('Tailwind')).toBeInTheDocument();
    });
  });

  describe('Variant-Specific Styling', () => {
    it('default variant has hover styles for links', () => {
      render(<Badge variant="default" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('[a&]:hover:bg-primary/90');
    });

    it('secondary variant has hover styles for links', () => {
      render(<Badge variant="secondary" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('[a&]:hover:bg-secondary/90');
    });

    it('destructive variant has custom focus ring', () => {
      render(<Badge variant="destructive" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('focus-visible:ring-destructive/20');
      expect(badge).toHaveClass('dark:focus-visible:ring-destructive/40');
    });

    it('destructive variant has dark mode styles', () => {
      render(<Badge variant="destructive" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('dark:bg-destructive/60');
    });

    it('outline variant has hover styles for links', () => {
      render(<Badge variant="outline" data-testid="badge" />);
      const badge = screen.getByTestId('badge');
      expect(badge).toHaveClass('[a&]:hover:bg-accent');
      expect(badge).toHaveClass('[a&]:hover:text-accent-foreground');
    });
  });
});
