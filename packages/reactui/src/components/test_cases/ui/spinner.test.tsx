import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Spinner } from '../../ui/spinner';

describe('Spinner Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toBeInTheDocument();
    });

    it('renders as an svg element', () => {
      const { container } = render(<Spinner />);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('renders with accessible status role', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('role', 'status');
    });

    it('renders with aria-label', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-label', 'Loading');
    });

    it('is visible to screen readers', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toBeVisible();
    });
  });

  describe('Default Styling', () => {
    it('applies default size class', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4');
    });

    it('applies animate-spin class', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('animate-spin');
    });

    it('has both default classes applied', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'animate-spin');
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      render(<Spinner className="custom-class" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('custom-class');
    });

    it('merges custom className with default classes', () => {
      render(<Spinner className="custom-class" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'animate-spin', 'custom-class');
    });

    it('allows overriding size with custom className', () => {
      render(<Spinner className="size-8" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-8');
    });

    it('accepts multiple custom classes', () => {
      render(<Spinner className="custom-1 custom-2 custom-3" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('custom-1', 'custom-2', 'custom-3');
    });

    it('handles empty className gracefully', () => {
      render(<Spinner className="" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'animate-spin');
    });

    it('handles undefined className', () => {
      render(<Spinner className={undefined} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'animate-spin');
    });
  });

  describe('Size Variants', () => {
    it('renders with size-3 class', () => {
      render(<Spinner className="size-3" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-3');
    });

    it('renders with size-4 class (default)', () => {
      render(<Spinner className="size-4" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4');
    });

    it('renders with size-6 class', () => {
      render(<Spinner className="size-6" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-6');
    });

    it('renders with size-8 class', () => {
      render(<Spinner className="size-8" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-8');
    });

    it('renders with custom size value', () => {
      render(<Spinner className="size-12" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-12');
    });
  });

  describe('Color Variants', () => {
    it('renders with text-red-500 color', () => {
      render(<Spinner className="text-red-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-red-500');
    });

    it('renders with text-green-500 color', () => {
      render(<Spinner className="text-green-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-green-500');
    });

    it('renders with text-blue-500 color', () => {
      render(<Spinner className="text-blue-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-blue-500');
    });

    it('renders with text-yellow-500 color', () => {
      render(<Spinner className="text-yellow-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-yellow-500');
    });

    it('renders with text-purple-500 color', () => {
      render(<Spinner className="text-purple-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-purple-500');
    });

    it('renders with custom color using currentColor', () => {
      render(<Spinner className="text-primary" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-primary');
    });
  });

  describe('HTML Attributes', () => {
    it('forwards standard HTML attributes to svg', () => {
      render(<Spinner data-testid="spinner-test" />);
      const spinner = screen.getByTestId('spinner-test');
      expect(spinner).toBeInTheDocument();
    });

    it('forwards id attribute', () => {
      render(<Spinner id="custom-spinner" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('id', 'custom-spinner');
    });

    it('forwards data attributes', () => {
      render(<Spinner data-custom="value" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('data-custom', 'value');
    });

    it('forwards style prop', () => {
      render(<Spinner style={{ opacity: 0.5 }} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveStyle({ opacity: 0.5 });
    });

    it('forwards title attribute', () => {
      render(<Spinner title="Loading spinner" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('title', 'Loading spinner');
    });
  });

  describe('Accessibility', () => {
    it('has role="status" for screen readers', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('role', 'status');
    });

    it('has default aria-label "Loading"', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-label', 'Loading');
    });

    it('allows custom aria-label', () => {
      render(<Spinner aria-label="Processing" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-label', 'Processing');
    });

    it('supports aria-describedby', () => {
      render(
        <>
          <Spinner aria-describedby="spinner-desc" />
          <div id="spinner-desc">Please wait</div>
        </>
      );
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-describedby', 'spinner-desc');
    });

    it('supports aria-live region', () => {
      render(<Spinner aria-live="polite" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-live', 'polite');
    });

    it('is not hidden from screen readers', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).not.toHaveAttribute('aria-hidden', 'true');
    });

    it('can be found by accessible name', () => {
      render(<Spinner />);
      expect(screen.getByLabelText('Loading')).toBeInTheDocument();
    });
  });

  describe('SVG Props', () => {
    it('forwards viewBox attribute', () => {
      render(<Spinner viewBox="0 0 50 50" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('viewBox', '0 0 50 50');
    });

    it('forwards width attribute', () => {
      render(<Spinner width={32} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('width', '32');
    });

    it('forwards height attribute', () => {
      render(<Spinner height={32} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('height', '32');
    });

    it('forwards fill attribute', () => {
      render(<Spinner fill="none" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('fill', 'none');
    });

    it('forwards stroke attribute', () => {
      render(<Spinner stroke="currentColor" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('stroke', 'currentColor');
    });

    it('forwards additional SVG attributes', () => {
      render(<Spinner opacity={0.8} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('opacity', '0.8');
    });
  });

  describe('Edge Cases', () => {
    it('handles null className', () => {
      render(<Spinner className={null as any} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'animate-spin');
    });

    it('handles very long className string', () => {
      const longClassName = 'class-'.repeat(100);
      render(<Spinner className={longClassName} />);
      const spinner = screen.getByRole('status');
      expect(spinner).toBeInTheDocument();
    });

    it('renders without any props', () => {
      render(<Spinner />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('handles conflicting size classes', () => {
      render(<Spinner className="size-3 size-8" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toBeInTheDocument();
    });

    it('renders multiple spinners independently', () => {
      render(
        <>
          <Spinner aria-label="Spinner 1" />
          <Spinner aria-label="Spinner 2" />
          <Spinner aria-label="Spinner 3" />
        </>
      );
      expect(screen.getByLabelText('Spinner 1')).toBeInTheDocument();
      expect(screen.getByLabelText('Spinner 2')).toBeInTheDocument();
      expect(screen.getByLabelText('Spinner 3')).toBeInTheDocument();
    });
  });

  describe('Animation', () => {
    it('has animate-spin class for rotation', () => {
      render(<Spinner />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('animate-spin');
    });

    it('maintains animate-spin with custom classes', () => {
      render(<Spinner className="size-8 text-red-500" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('animate-spin');
    });

    it('can disable animation with custom class', () => {
      render(<Spinner className="animate-none" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('animate-none');
    });
  });

  describe('Responsive Behavior', () => {
    it('applies responsive size classes', () => {
      render(<Spinner className="size-4 md:size-6 lg:size-8" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'md:size-6', 'lg:size-8');
    });

    it('applies responsive color classes', () => {
      render(<Spinner className="text-blue-500 dark:text-blue-300" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-blue-500', 'dark:text-blue-300');
    });

    it('handles mobile-first responsive classes', () => {
      render(<Spinner className="size-3 sm:size-4 md:size-6 lg:size-8 xl:size-10" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-3', 'sm:size-4', 'md:size-6', 'lg:size-8', 'xl:size-10');
    });
  });

  describe('Spacing and Layout', () => {
    it('accepts margin classes', () => {
      render(<Spinner className="m-4" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('m-4');
    });

    it('accepts padding classes (though uncommon for svg)', () => {
      render(<Spinner className="p-2" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('p-2');
    });

    it('accepts display classes', () => {
      render(<Spinner className="inline-block" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('inline-block');
    });

    it('accepts positioning classes', () => {
      render(<Spinner className="absolute top-0 left-0" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('absolute', 'top-0', 'left-0');
    });
  });

  describe('Performance', () => {
    it('renders efficiently with minimal props', () => {
      const startTime = performance.now();
      render(<Spinner />);
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('renders efficiently with many props', () => {
      const startTime = performance.now();
      render(
        <Spinner
          className="size-8 text-blue-500 m-4"
          data-testid="spinner"
          aria-label="Custom loading"
          title="Loading"
        />
      );
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('does not cause unnecessary re-renders', () => {
      const renderSpy = vi.fn();
      const TestComponent = () => {
        renderSpy();
        return <Spinner />;
      };

      const { rerender } = render(<TestComponent />);
      rerender(<TestComponent />);
      
      expect(renderSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('Dark Mode Support', () => {
    it('accepts dark mode color classes', () => {
      render(<Spinner className="text-gray-900 dark:text-gray-100" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('text-gray-900', 'dark:text-gray-100');
    });

    it('accepts dark mode size adjustments', () => {
      render(<Spinner className="size-4 dark:size-6" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('size-4', 'dark:size-6');
    });

    it('supports opacity adjustments for dark mode', () => {
      render(<Spinner className="opacity-100 dark:opacity-75" />);
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('opacity-100', 'dark:opacity-75');
    });
  });

  describe('Integration with Other Components', () => {
    it('renders inside a button', () => {
      render(
        <button>
          <Spinner />
          <span>Loading...</span>
        </button>
      );
      const button = screen.getByRole('button');
      const spinner = screen.getByRole('status');
      expect(button).toContainElement(spinner);
    });

    it('renders with text sibling', () => {
      render(
        <div>
          <Spinner />
          <span>Loading...</span>
        </div>
      );
      expect(screen.getByRole('status')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('renders multiple spinners in a group', () => {
      render(
        <div>
          <Spinner className="size-3" aria-label="Small" />
          <Spinner className="size-4" aria-label="Medium" />
          <Spinner className="size-6" aria-label="Large" />
        </div>
      );
      expect(screen.getByLabelText('Small')).toBeInTheDocument();
      expect(screen.getByLabelText('Medium')).toBeInTheDocument();
      expect(screen.getByLabelText('Large')).toBeInTheDocument();
    });

    it('works within flex layouts', () => {
      render(
        <div className="flex items-center gap-4">
          <Spinner />
          <span>Processing...</span>
        </div>
      );
      const spinner = screen.getByRole('status');
      expect(spinner.parentElement).toHaveClass('flex', 'items-center', 'gap-4');
    });

    it('works within grid layouts', () => {
      render(
        <div className="grid grid-cols-3 gap-2">
          <Spinner aria-label="Spinner 1" />
          <Spinner aria-label="Spinner 2" />
          <Spinner aria-label="Spinner 3" />
        </div>
      );
      const container = screen.getByLabelText('Spinner 1').parentElement;
      expect(container).toHaveClass('grid', 'grid-cols-3', 'gap-2');
    });
  });

  describe('Event Handling', () => {
    it('forwards onClick event', async () => {
      const handleClick = vi.fn();
      render(<Spinner onClick={handleClick} />);
      
      await userEvent.click(screen.getByRole('status'));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('forwards onMouseEnter event', async () => {
      const handleMouseEnter = vi.fn();
      render(<Spinner onMouseEnter={handleMouseEnter} />);
      
      await userEvent.hover(screen.getByRole('status'));
      
      expect(handleMouseEnter).toHaveBeenCalledTimes(1);
    });

    it('forwards onMouseLeave event', async () => {
      const handleMouseLeave = vi.fn();
      render(<Spinner onMouseLeave={handleMouseLeave} />);
      
      const spinner = screen.getByRole('status');
      await userEvent.hover(spinner);
      await userEvent.unhover(spinner);
      
      expect(handleMouseLeave).toHaveBeenCalledTimes(1);
    });

    it('forwards onFocus event', async () => {
      const handleFocus = vi.fn();
      render(<Spinner onFocus={handleFocus} tabIndex={0} />);
      
      await userEvent.tab();
      
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });
  });

  describe('Conditional Rendering', () => {
    it('renders when condition is true', () => {
      const isLoading = true;
      render(<div>{isLoading && <Spinner />}</div>);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('does not render when condition is false', () => {
      const isLoading = false;
      render(<div>{isLoading && <Spinner />}</div>);
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('toggles visibility based on state', () => {
      const { rerender } = render(<Spinner className={true ? 'block' : 'hidden'} />);
      let spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('block');

      rerender(<Spinner className={false ? 'block' : 'hidden'} />);
      spinner = screen.getByRole('status');
      expect(spinner).toHaveClass('hidden');
    });
  });
});
