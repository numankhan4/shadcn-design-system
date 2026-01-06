/**
 * Button Component Unit Tests
 * 
 * Tests the Button component from @c4/reactui.
 * This is a shadcn-based component tested via wrapper pattern.
 * 
 * Test Coverage:
 * - Rendering (text, children, className)
 * - Variants (default, destructive, outline, secondary, ghost, link)
 * - Sizes (default, sm, lg, icon, icon-sm, icon-lg)
 * - States (disabled, loading)
 * - Interactions (click, keyboard)
 * - Accessibility (role, ARIA attributes, focus)
 * 
 * @see docs/UNIT_TESTING_GUIDE.md for testing guidelines
 */

import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../../../src/components/ui/Button';
import { 
  buttonPropsFixtures, 
  createDisabledState, 
  createLoadingState 
} from '../../../__fixtures__';

// ============================================================================
// RENDERING TESTS
// ============================================================================

describe('Button - Rendering', () => {
  it('renders button with text content', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it('renders button with default variant and size', () => {
    render(<Button>Default Button</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-variant', 'default');
    expect(button).toHaveAttribute('data-size', 'default');
  });

  it('renders children as ReactNode', () => {
    render(
      <Button>
        <span data-testid="icon">🚀</span>
        <span>Launch</span>
      </Button>
    );
    
    const button = screen.getByRole('button');
    expect(within(button).getByTestId('icon')).toBeInTheDocument();
    expect(within(button).getByText('Launch')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Button className="custom-class">Custom</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('passes through HTML attributes', () => {
    render(
      <Button 
        id="test-button" 
        data-testid="custom-button"
        title="Button title"
      >
        Test
      </Button>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('id', 'test-button');
    expect(button).toHaveAttribute('data-testid', 'custom-button');
    expect(button).toHaveAttribute('title', 'Button title');
  });

  it('renders with data-slot attribute', () => {
    render(<Button>Slot Test</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-slot', 'button');
  });
});

// ============================================================================
// VARIANT TESTS
// ============================================================================

describe('Button - Variants', () => {
  const variants = buttonPropsFixtures.variants;

  it.each(variants)('renders %s variant correctly', (variant) => {
    render(<Button variant={variant}>{variant} Button</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-variant', variant);
  });

  it('applies correct classes for default variant', () => {
    render(<Button variant="default">Default</Button>);
    
    const button = screen.getByRole('button');
    // Class assertions check that variant classes are applied
    expect(button.className).toContain('bg-primary');
  });

  it('applies correct classes for destructive variant', () => {
    render(<Button variant="destructive">Delete</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('bg-destructive');
  });

  it('applies correct classes for outline variant', () => {
    render(<Button variant="outline">Outline</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('border');
    expect(button.className).toContain('bg-background');
  });

  it('applies correct classes for secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('bg-secondary');
  });

  it('applies correct classes for ghost variant', () => {
    render(<Button variant="ghost">Ghost</Button>);
    
    const button = screen.getByRole('button');
    // Ghost variant has hover:bg-accent class
    expect(button.className).toContain('hover:bg-accent');
  });

  it('applies correct classes for link variant', () => {
    render(<Button variant="link">Link</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('text-primary');
    expect(button.className).toContain('underline-offset-4');
  });
});

// ============================================================================
// SIZE TESTS
// ============================================================================

describe('Button - Sizes', () => {
  const sizes = buttonPropsFixtures.sizes;

  it.each(sizes)('renders %s size correctly', (size) => {
    render(<Button size={size}>{size} Button</Button>);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('data-size', size);
  });

  it('applies correct height for default size', () => {
    render(<Button size="default">Default Size</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('h-9');
  });

  it('applies correct height for sm size', () => {
    render(<Button size="sm">Small</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('h-8');
  });

  it('applies correct height for lg size', () => {
    render(<Button size="lg">Large</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('h-10');
  });

  it('applies correct dimensions for icon size', () => {
    render(<Button size="icon">🔍</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('size-9');
  });
});

// ============================================================================
// STATE TESTS
// ============================================================================

describe('Button - States', () => {
  describe('Disabled State', () => {
    it('renders disabled button', () => {
      render(<Button disabled>Disabled</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('applies disabled styles', () => {
      render(<Button disabled>Disabled</Button>);
      
      const button = screen.getByRole('button');
      expect(button.className).toContain('disabled:pointer-events-none');
      expect(button.className).toContain('disabled:opacity-50');
    });

    it('does not call onClick when disabled', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button disabled onClick={handleClick}>Disabled</Button>);
      
      const button = screen.getByRole('button');
      await user.click(button);
      
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('renders loading button with aria-busy', () => {
      const loadingProps = createLoadingState();
      render(<Button {...loadingProps}>Loading...</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-busy', 'true');
      expect(button).toBeDisabled();
    });
  });
});

// ============================================================================
// INTERACTION TESTS
// ============================================================================

describe('Button - Interactions', () => {
  describe('Click Events', () => {
    it('calls onClick handler when clicked', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Click Me</Button>);
      
      await user.click(screen.getByRole('button'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('passes event object to onClick handler', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Click Me</Button>);
      
      await user.click(screen.getByRole('button'));
      
      expect(handleClick).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'click',
        })
      );
    });

    it('handles multiple rapid clicks', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Click Me</Button>);
      
      const button = screen.getByRole('button');
      await user.click(button);
      await user.click(button);
      await user.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('Keyboard Events', () => {
    it('activates on Enter key', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Enter Test</Button>);
      
      const button = screen.getByRole('button');
      button.focus();
      await user.keyboard('{Enter}');
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('activates on Space key', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Space Test</Button>);
      
      const button = screen.getByRole('button');
      button.focus();
      await user.keyboard(' ');
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not activate on other keys', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      
      render(<Button onClick={handleClick}>Key Test</Button>);
      
      const button = screen.getByRole('button');
      button.focus();
      await user.keyboard('a');
      
      expect(handleClick).not.toHaveBeenCalled();
    });
  });
});

// ============================================================================
// ACCESSIBILITY TESTS
// ============================================================================

describe('Button - Accessibility', () => {
  it('has correct button role', () => {
    render(<Button>Accessible Button</Button>);
    
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('is focusable', () => {
    render(<Button>Focusable</Button>);
    
    const button = screen.getByRole('button');
    button.focus();
    
    expect(button).toHaveFocus();
  });

  it('has accessible name from text content', () => {
    render(<Button>Submit Form</Button>);
    
    expect(screen.getByRole('button', { name: /submit form/i })).toBeInTheDocument();
  });

  it('supports aria-label for custom accessible name', () => {
    render(<Button aria-label="Close dialog">×</Button>);
    
    expect(screen.getByRole('button', { name: /close dialog/i })).toBeInTheDocument();
  });

  it('supports aria-describedby', () => {
    render(
      <>
        <Button aria-describedby="help-text">Submit</Button>
        <span id="help-text">Submits the form</span>
      </>
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-describedby', 'help-text');
  });

  it('includes focus-visible styles', () => {
    render(<Button>Focus Visible</Button>);
    
    const button = screen.getByRole('button');
    expect(button.className).toContain('focus-visible:ring-ring/50');
  });

  it('is excluded from tab order when disabled', async () => {
    const user = userEvent.setup();
    
    render(
      <>
        <Button>First</Button>
        <Button disabled>Disabled</Button>
        <Button>Last</Button>
      </>
    );
    
    const firstButton = screen.getByRole('button', { name: 'First' });
    const lastButton = screen.getByRole('button', { name: 'Last' });
    
    await user.tab();
    expect(firstButton).toHaveFocus();
    
    await user.tab();
    expect(lastButton).toHaveFocus();
  });
});

// ============================================================================
// ASCHILD (SLOT) TESTS
// ============================================================================

describe('Button - asChild (Slot)', () => {
  it('renders as anchor when asChild is true', () => {
    render(
      <Button asChild>
        <a href="/test">Link Button</a>
      </Button>
    );
    
    const link = screen.getByRole('link', { name: /link button/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/test');
    expect(link).toHaveAttribute('data-slot', 'button');
  });

  it('merges className with child element', () => {
    render(
      <Button asChild className="button-class">
        <a href="/test" className="link-class">Merged Classes</a>
      </Button>
    );
    
    const link = screen.getByRole('link');
    expect(link).toHaveClass('button-class');
    // Note: The Slot component merges classes
  });
});

// ============================================================================
// REGRESSION TESTS (Prop Combinations)
// ============================================================================

describe('Button - Regression (Prop Combinations)', () => {
  it('renders all variant + size combinations without errors', () => {
    const combinations = buttonPropsFixtures.getAllCombinations();
    
    combinations.forEach(({ variant, size, disabled }) => {
      const { unmount } = render(
        <Button variant={variant} size={size} disabled={disabled}>
          {variant}-{size}{disabled ? '-disabled' : ''}
        </Button>
      );
      
      expect(screen.getByRole('button')).toBeInTheDocument();
      unmount();
    });
  });

  it('maintains correct data attributes across all combinations', () => {
    buttonPropsFixtures.variants.forEach(variant => {
      buttonPropsFixtures.sizes.forEach(size => {
        const { unmount } = render(
          <Button variant={variant} size={size}>Test</Button>
        );
        
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('data-variant', variant);
        expect(button).toHaveAttribute('data-size', size);
        unmount();
      });
    });
  });
});
