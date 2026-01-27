import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Alert, AlertTitle, AlertDescription } from '../../ui/alert';

describe('Alert Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<Alert />);
      const alert = container.querySelector('[data-slot="alert"]');
      expect(alert).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(<Alert>Alert content</Alert>);
      expect(screen.getByText('Alert content')).toBeInTheDocument();
    });

    it('renders as a div element', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert.tagName).toBe('DIV');
    });

    it('has correct data-slot attribute', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('data-slot', 'alert');
    });

    it('has role="alert" attribute', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('role', 'alert');
    });

    it('applies default styling classes', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('relative');
      expect(alert).toHaveClass('w-full');
      expect(alert).toHaveClass('rounded-lg');
      expect(alert).toHaveClass('border');
      expect(alert).toHaveClass('px-4');
      expect(alert).toHaveClass('py-3');
      expect(alert).toHaveClass('text-sm');
      expect(alert).toHaveClass('grid');
    });

    it('renders with all sub-components', () => {
      render(
        <Alert data-testid="alert">
          <AlertTitle data-testid="title">Title</AlertTitle>
          <AlertDescription data-testid="description">Description</AlertDescription>
        </Alert>
      );

      expect(screen.getByTestId('alert')).toBeInTheDocument();
      expect(screen.getByTestId('title')).toBeInTheDocument();
      expect(screen.getByTestId('description')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies default variant classes', () => {
      render(<Alert variant="default" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-card');
      expect(alert).toHaveClass('text-card-foreground');
    });

    it('applies destructive variant classes', () => {
      render(<Alert variant="destructive" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('text-opacity-destructive-99');
      expect(alert).toHaveClass('bg-card');
    });

    it('defaults to default variant when no variant specified', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-card');
      expect(alert).toHaveClass('text-card-foreground');
    });

    it('renders destructive variant with all sub-components', () => {
      render(
        <Alert variant="destructive" data-testid="alert">
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>This is a destructive alert</AlertDescription>
        </Alert>
      );

      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('text-opacity-destructive-99');
      expect(screen.getByText('Warning')).toBeInTheDocument();
      expect(screen.getByText('This is a destructive alert')).toBeInTheDocument();
    });
  });

  describe('AlertTitle Component', () => {
    it('renders without crashing', () => {
      render(<AlertTitle data-testid="title" />);
      expect(screen.getByTestId('title')).toBeInTheDocument();
    });

    it('renders with text content', () => {
      render(<AlertTitle>Alert Title</AlertTitle>);
      expect(screen.getByText('Alert Title')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<AlertTitle data-testid="title" />);
      expect(screen.getByTestId('title')).toHaveAttribute('data-slot', 'alert-title');
    });

    it('applies default styling classes', () => {
      render(<AlertTitle data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('col-start-2');
      expect(title).toHaveClass('line-clamp-1');
      expect(title).toHaveClass('min-h-4');
      expect(title).toHaveClass('font-medium');
      expect(title).toHaveClass('tracking-tight');
    });

    it('renders as a div element', () => {
      render(<AlertTitle data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title.tagName).toBe('DIV');
    });

    it('renders with complex children', () => {
      render(
        <AlertTitle>
          <span>Complex</span> <strong>Title</strong>
        </AlertTitle>
      );
      expect(screen.getByText('Complex')).toBeInTheDocument();
      expect(screen.getByText('Title')).toBeInTheDocument();
    });
  });

  describe('AlertDescription Component', () => {
    it('renders without crashing', () => {
      render(<AlertDescription data-testid="description" />);
      expect(screen.getByTestId('description')).toBeInTheDocument();
    });

    it('renders with text content', () => {
      render(<AlertDescription>Alert Description</AlertDescription>);
      expect(screen.getByText('Alert Description')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<AlertDescription data-testid="description" />);
      expect(screen.getByTestId('description')).toHaveAttribute('data-slot', 'alert-description');
    });

    it('applies default styling classes', () => {
      render(<AlertDescription data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('text-muted-foreground');
      expect(description).toHaveClass('col-start-2');
      expect(description).toHaveClass('grid');
      expect(description).toHaveClass('justify-items-start');
      expect(description).toHaveClass('gap-1');
      expect(description).toHaveClass('text-sm');
    });

    it('renders as a div element', () => {
      render(<AlertDescription data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description.tagName).toBe('DIV');
    });

    it('renders with long text content', () => {
      const longText = 'This is a very long description that should wrap properly within the alert component and maintain proper spacing and styling throughout the entire content area.';
      render(<AlertDescription>{longText}</AlertDescription>);
      expect(screen.getByText(longText)).toBeInTheDocument();
    });

    it('renders with multiple paragraphs', () => {
      render(
        <AlertDescription>
          <p>First paragraph</p>
          <p>Second paragraph</p>
        </AlertDescription>
      );
      expect(screen.getByText('First paragraph')).toBeInTheDocument();
      expect(screen.getByText('Second paragraph')).toBeInTheDocument();
    });
  });

  describe('Custom Styling', () => {
    it('merges custom className on Alert', () => {
      render(<Alert className="custom-alert-class" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('custom-alert-class');
      expect(alert).toHaveClass('bg-card'); // Still has default classes
    });

    it('merges custom className on AlertTitle', () => {
      render(<AlertTitle className="custom-title-class" data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('custom-title-class');
      expect(title).toHaveClass('font-medium'); // Still has default classes
    });

    it('merges custom className on AlertDescription', () => {
      render(<AlertDescription className="custom-desc-class" data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('custom-desc-class');
      expect(description).toHaveClass('text-muted-foreground'); // Still has default classes
    });

    it('applies custom border color', () => {
      render(<Alert className="border-red-500" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('border-red-500');
    });

    it('applies custom background color', () => {
      render(<Alert className="bg-blue-100" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-blue-100');
    });
  });

  describe('HTML Attributes', () => {
    it('accepts and applies standard div attributes on Alert', () => {
      render(
        <Alert
          data-testid="alert"
          id="test-alert"
          aria-label="Test Alert"
        />
      );
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('id', 'test-alert');
      expect(alert).toHaveAttribute('aria-label', 'Test Alert');
    });

    it('accepts and applies standard div attributes on AlertTitle', () => {
      render(
        <AlertTitle
          data-testid="title"
          id="test-title"
        />
      );
      const title = screen.getByTestId('title');
      expect(title).toHaveAttribute('id', 'test-title');
    });

    it('accepts and applies standard div attributes on AlertDescription', () => {
      render(
        <AlertDescription
          data-testid="description"
          id="test-description"
        />
      );
      const description = screen.getByTestId('description');
      expect(description).toHaveAttribute('id', 'test-description');
    });
  });

  describe('Composite Layouts', () => {
    it('renders a simple alert with title only', () => {
      render(
        <Alert>
          <AlertTitle>Simple Alert</AlertTitle>
        </Alert>
      );
      expect(screen.getByText('Simple Alert')).toBeInTheDocument();
    });

    it('renders a complete alert with title and description', () => {
      render(
        <Alert>
          <AlertTitle>Complete Alert</AlertTitle>
          <AlertDescription>This alert has both title and description</AlertDescription>
        </Alert>
      );

      expect(screen.getByText('Complete Alert')).toBeInTheDocument();
      expect(screen.getByText('This alert has both title and description')).toBeInTheDocument();
    });

    it('renders alert with icon and content', () => {
      render(
        <Alert data-testid="alert">
          <svg data-testid="icon">
            <title>Icon</title>
          </svg>
          <AlertTitle>With Icon</AlertTitle>
          <AlertDescription>Alert with icon element</AlertDescription>
        </Alert>
      );

      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByText('With Icon')).toBeInTheDocument();
      expect(screen.getByText('Alert with icon element')).toBeInTheDocument();
    });

    it('renders destructive alert with all components', () => {
      render(
        <Alert variant="destructive">
          <svg>
            <title>Warning Icon</title>
          </svg>
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Something went wrong</AlertDescription>
        </Alert>
      );

      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    });

    it('renders multiple alerts in a container', () => {
      render(
        <div>
          <Alert data-testid="alert-1">
            <AlertTitle>Alert 1</AlertTitle>
          </Alert>
          <Alert data-testid="alert-2">
            <AlertTitle>Alert 2</AlertTitle>
          </Alert>
          <Alert data-testid="alert-3">
            <AlertTitle>Alert 3</AlertTitle>
          </Alert>
        </div>
      );

      expect(screen.getByTestId('alert-1')).toBeInTheDocument();
      expect(screen.getByTestId('alert-2')).toBeInTheDocument();
      expect(screen.getByTestId('alert-3')).toBeInTheDocument();
      expect(screen.getByText('Alert 1')).toBeInTheDocument();
      expect(screen.getByText('Alert 2')).toBeInTheDocument();
      expect(screen.getByText('Alert 3')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('renders Alert without any children', () => {
      render(<Alert data-testid="alert" />);
      expect(screen.getByTestId('alert')).toBeInTheDocument();
      expect(screen.getByTestId('alert')).toBeEmptyDOMElement();
    });

    it('renders AlertTitle with empty string', () => {
      render(<AlertTitle data-testid="title"></AlertTitle>);
      expect(screen.getByTestId('title')).toBeInTheDocument();
      expect(screen.getByTestId('title')).toBeEmptyDOMElement();
    });

    it('renders AlertDescription with empty string', () => {
      render(<AlertDescription data-testid="description"></AlertDescription>);
      expect(screen.getByTestId('description')).toBeInTheDocument();
      expect(screen.getByTestId('description')).toBeEmptyDOMElement();
    });

    it('renders Alert with only AlertDescription', () => {
      render(
        <Alert>
          <AlertDescription>Description only</AlertDescription>
        </Alert>
      );
      expect(screen.getByText('Description only')).toBeInTheDocument();
    });

    it('handles very long title text with line-clamp', () => {
      const longTitle = 'This is an extremely long title that should be clamped to a single line and might cause layout issues if not properly handled by the component styles';
      render(<AlertTitle>{longTitle}</AlertTitle>);
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it('handles special characters in content', () => {
      render(
        <Alert>
          <AlertTitle>Special chars: &lt;&gt;&amp;"'</AlertTitle>
          <AlertDescription>Description with special chars</AlertDescription>
        </Alert>
      );
      expect(screen.getByText(/Special chars:/)).toBeInTheDocument();
      expect(screen.getByText('Description with special chars')).toBeInTheDocument();
    });

    it('renders nested HTML in description', () => {
      render(
        <AlertDescription>
          <strong>Bold text</strong> and <em>italic text</em>
        </AlertDescription>
      );
      expect(screen.getByText('Bold text')).toBeInTheDocument();
      expect(screen.getByText('italic text')).toBeInTheDocument();
    });

    it('renders with multiple icons', () => {
      render(
        <Alert data-testid="alert">
          <svg data-testid="icon-1">
            <title>Icon 1</title>
          </svg>
          <svg data-testid="icon-2">
            <title>Icon 2</title>
          </svg>
          <AlertTitle>Multi-icon Alert</AlertTitle>
        </Alert>
      );
      expect(screen.getByTestId('icon-1')).toBeInTheDocument();
      expect(screen.getByTestId('icon-2')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has role="alert" by default', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('role', 'alert');
    });

    it('supports ARIA labels on Alert', () => {
      render(<Alert aria-label="Important notification" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('aria-label', 'Important notification');
    });

    it('supports aria-describedby', () => {
      render(
        <Alert data-testid="alert" aria-describedby="alert-description">
          <AlertTitle>Title</AlertTitle>
          <AlertDescription id="alert-description">Description</AlertDescription>
        </Alert>
      );
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('aria-describedby', 'alert-description');
    });

    it('supports aria-labelledby', () => {
      render(
        <Alert data-testid="alert" aria-labelledby="alert-title">
          <AlertTitle id="alert-title">Title</AlertTitle>
          <AlertDescription>Description</AlertDescription>
        </Alert>
      );
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('aria-labelledby', 'alert-title');
    });

    it('can be queried by role', () => {
      render(
        <Alert>
          <AlertTitle>Alert Title</AlertTitle>
        </Alert>
      );
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('AlertTitle can be associated with AlertDescription', () => {
      render(
        <Alert>
          <AlertTitle id="alert-title">Title</AlertTitle>
          <AlertDescription aria-labelledby="alert-title">
            Description linked to title
          </AlertDescription>
        </Alert>
      );
      const title = screen.getByText('Title');
      const description = screen.getByText('Description linked to title');
      expect(title).toHaveAttribute('id', 'alert-title');
      expect(description).toHaveAttribute('aria-labelledby', 'alert-title');
    });

    it('supports aria-live for dynamic content', () => {
      render(<Alert aria-live="polite" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('aria-live', 'polite');
    });

    it('supports aria-atomic for screen readers', () => {
      render(<Alert aria-atomic="true" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('aria-atomic', 'true');
    });
  });

  describe('Data Attributes', () => {
    it('all components have correct data-slot attributes', () => {
      render(
        <Alert data-testid="alert">
          <AlertTitle data-testid="title">Title</AlertTitle>
          <AlertDescription data-testid="description">Description</AlertDescription>
        </Alert>
      );

      expect(screen.getByTestId('alert')).toHaveAttribute('data-slot', 'alert');
      expect(screen.getByTestId('title')).toHaveAttribute('data-slot', 'alert-title');
      expect(screen.getByTestId('description')).toHaveAttribute('data-slot', 'alert-description');
    });

    it('accepts custom data attributes', () => {
      render(
        <Alert
          data-testid="alert"
          data-category="notification"
          data-priority="high"
        />
      );
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveAttribute('data-category', 'notification');
      expect(alert).toHaveAttribute('data-priority', 'high');
    });
  });

  describe('Grid Layout', () => {
    it('Alert uses grid layout', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('grid');
    });

    it('Alert has conditional grid columns based on SVG presence', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      // has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] when SVG is present
      // grid-cols-[0_1fr] when no SVG
      expect(alert).toHaveClass('grid-cols-[0_1fr]');
    });

    it('AlertTitle has correct grid positioning', () => {
      render(<AlertTitle data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('col-start-2');
    });

    it('AlertDescription has correct grid positioning', () => {
      render(<AlertDescription data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('col-start-2');
    });
  });

  describe('Icon Integration', () => {
    it('renders with SVG icon at the start', () => {
      render(
        <Alert data-testid="alert">
          <svg data-testid="icon" className="size-4">
            <title>Info Icon</title>
          </svg>
          <AlertTitle>With Icon</AlertTitle>
        </Alert>
      );
      
      const icon = screen.getByTestId('icon');
      const title = screen.getByText('With Icon');
      
      expect(icon).toBeInTheDocument();
      expect(title).toBeInTheDocument();
    });

    it('applies SVG styling classes', () => {
      render(
        <Alert data-testid="alert">
          <svg data-testid="icon">
            <title>Icon</title>
          </svg>
          <AlertTitle>Title</AlertTitle>
        </Alert>
      );
      
      // The parent Alert should have classes that target [&>svg]
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('[&>svg]:size-4');
      expect(alert).toHaveClass('[&>svg]:translate-y-0.5');
      expect(alert).toHaveClass('[&>svg]:text-current');
    });
  });

  describe('Styling Consistency', () => {
    it('Alert has consistent border and padding', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('border');
      expect(alert).toHaveClass('rounded-lg');
      expect(alert).toHaveClass('px-4');
      expect(alert).toHaveClass('py-3');
    });

    it('Alert is full width', () => {
      render(<Alert data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('w-full');
      expect(alert).toHaveClass('relative');
    });

    it('AlertTitle has consistent typography', () => {
      render(<AlertTitle data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('font-medium');
      expect(title).toHaveClass('tracking-tight');
      expect(title).toHaveClass('min-h-4');
    });

    it('AlertDescription has consistent text styling', () => {
      render(<AlertDescription data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('text-sm');
      expect(description).toHaveClass('text-muted-foreground');
    });
  });

  describe('Variant-Specific Styling', () => {
    it('destructive variant affects description text color', () => {
      render(
        <Alert variant="destructive" data-testid="alert">
          <AlertDescription data-testid="description">Warning message</AlertDescription>
        </Alert>
      );
      
      const alert = screen.getByTestId('alert');
      // The alert should have classes that target the description
      expect(alert).toHaveClass('*:data-[slot=alert-description]:text-opacity-destructive-99');
    });

    it('default variant uses card background', () => {
      render(<Alert variant="default" data-testid="alert" />);
      const alert = screen.getByTestId('alert');
      expect(alert).toHaveClass('bg-card');
      expect(alert).toHaveClass('text-card-foreground');
    });
  });
});
