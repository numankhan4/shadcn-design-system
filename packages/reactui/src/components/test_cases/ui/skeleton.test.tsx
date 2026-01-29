import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Skeleton } from '../../ui/skeleton';

describe('Skeleton Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('renders as a div element', () => {
      const { container } = render(<Skeleton />);
      const skeleton = container.querySelector('[data-slot="skeleton"]');
      expect(skeleton?.tagName).toBe('DIV');
    });

    it('has correct data-slot attribute', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('data-slot', 'skeleton');
    });

    it('renders with children content', () => {
      render(<Skeleton data-testid="skeleton">Loading...</Skeleton>);
      expect(screen.getByTestId('skeleton')).toHaveTextContent('Loading...');
    });

    it('renders multiple skeletons', () => {
      render(
        <div>
          <Skeleton data-testid="skeleton-1" />
          <Skeleton data-testid="skeleton-2" />
          <Skeleton data-testid="skeleton-3" />
        </div>
      );
      expect(screen.getByTestId('skeleton-1')).toBeInTheDocument();
      expect(screen.getByTestId('skeleton-2')).toBeInTheDocument();
      expect(screen.getByTestId('skeleton-3')).toBeInTheDocument();
    });
  });

  describe('Default Styling', () => {
    it('applies default classes', () => {
      render(<Skeleton data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
    });

    it('has pulse animation class', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('animate-pulse');
    });

    it('has default background class', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('bg-accent');
    });

    it('has default border radius', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('rounded-md');
    });
  });

  describe('Custom Styling', () => {
    it('merges custom className with default classes', () => {
      render(<Skeleton className="custom-class" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md', 'custom-class');
    });

    it('applies custom width', () => {
      render(<Skeleton className="w-32" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('w-32');
    });

    it('applies custom height', () => {
      render(<Skeleton className="h-8" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('h-8');
    });

    it('applies custom dimensions with specific values', () => {
      render(<Skeleton className="w-[250px] h-[125px]" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('w-[250px]', 'h-[125px]');
    });

    it('overrides background color', () => {
      render(<Skeleton className="bg-gray-200" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('bg-gray-200');
    });

    it('overrides border radius', () => {
      render(<Skeleton className="rounded-full" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('rounded-full');
    });

    it('applies custom border radius with xl', () => {
      render(<Skeleton className="rounded-xl" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('rounded-xl');
    });

    it('removes border radius', () => {
      render(<Skeleton className="rounded-none" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('rounded-none');
    });

    it('applies opacity classes', () => {
      render(<Skeleton className="bg-opacity-secondary-10" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('bg-opacity-secondary-10');
    });

    it('applies multiple custom classes', () => {
      render(
        <Skeleton 
          className="w-full h-24 rounded-lg bg-gray-300 shadow-md" 
          data-testid="skeleton" 
        />
      );
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('w-full', 'h-24', 'rounded-lg', 'bg-gray-300', 'shadow-md');
    });
  });

  describe('Shape Variants', () => {
    it('renders circle skeleton', () => {
      render(<Skeleton className="h-12 w-12 rounded-full" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('h-12', 'w-12', 'rounded-full');
    });

    it('renders square skeleton', () => {
      render(<Skeleton className="h-12 w-12" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('h-12', 'w-12');
    });

    it('renders rectangular skeleton', () => {
      render(<Skeleton className="h-4 w-[250px]" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('h-4', 'w-[250px]');
    });

    it('renders large card skeleton', () => {
      render(<Skeleton className="h-[125px] w-[250px] rounded-xl" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('h-[125px]', 'w-[250px]', 'rounded-xl');
    });
  });

  describe('HTML Attributes', () => {
    it('forwards arbitrary props', () => {
      render(<Skeleton data-testid="skeleton" data-custom="value" id="my-skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveAttribute('data-custom', 'value');
      expect(skeleton).toHaveAttribute('id', 'my-skeleton');
    });

    it('supports role attribute', () => {
      render(<Skeleton role="status" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('role', 'status');
    });

    it('supports aria-label', () => {
      render(<Skeleton aria-label="Loading content" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-label', 'Loading content');
    });

    it('supports aria-busy attribute', () => {
      render(<Skeleton aria-busy="true" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-busy', 'true');
    });

    it('supports title attribute', () => {
      render(<Skeleton title="Loading..." data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('title', 'Loading...');
    });

    it('forwards onClick handler', async () => {
      const handleClick = vi.fn();
      render(<Skeleton onClick={handleClick} data-testid="skeleton" />);
      
      await userEvent.click(screen.getByTestId('skeleton'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('supports data attributes', () => {
      render(
        <Skeleton 
          data-testid="skeleton"
          data-loading="true"
          data-type="card"
        />
      );
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveAttribute('data-loading', 'true');
      expect(skeleton).toHaveAttribute('data-type', 'card');
    });
  });

  describe('Accessibility', () => {
    it('can be used with role="status"', () => {
      render(<Skeleton role="status" aria-label="Loading" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveAttribute('role', 'status');
      expect(skeleton).toHaveAttribute('aria-label', 'Loading');
    });

    it('supports aria-live for screen readers', () => {
      render(<Skeleton aria-live="polite" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-live', 'polite');
    });

    it('supports screen reader text', () => {
      render(
        <Skeleton data-testid="skeleton">
          <span className="sr-only">Loading content...</span>
        </Skeleton>
      );
      expect(screen.getByText('Loading content...')).toBeInTheDocument();
    });

    it('can include accessible loading message', () => {
      render(
        <Skeleton role="status" aria-label="Loading user profile" data-testid="skeleton">
          <span className="sr-only">Loading user profile...</span>
        </Skeleton>
      );
      expect(screen.getByText('Loading user profile...')).toBeInTheDocument();
    });

    it('supports aria-hidden for decorative skeletons', () => {
      render(<Skeleton aria-hidden="true" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Composite Patterns', () => {
    it('renders card skeleton with image and text', () => {
      const { container } = render(
        <div>
          <Skeleton className="h-[125px] w-[250px] rounded-xl" data-testid="image" />
          <Skeleton className="h-4 w-[250px] mt-2" data-testid="text-1" />
          <Skeleton className="h-4 w-[200px] mt-2" data-testid="text-2" />
        </div>
      );
      expect(screen.getByTestId('image')).toBeInTheDocument();
      expect(screen.getByTestId('text-1')).toBeInTheDocument();
      expect(screen.getByTestId('text-2')).toBeInTheDocument();
    });

    it('renders avatar with name skeleton', () => {
      const { container } = render(
        <div className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" data-testid="avatar" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" data-testid="name" />
            <Skeleton className="h-4 w-[200px]" data-testid="email" />
          </div>
        </div>
      );
      expect(screen.getByTestId('avatar')).toBeInTheDocument();
      expect(screen.getByTestId('name')).toBeInTheDocument();
      expect(screen.getByTestId('email')).toBeInTheDocument();
    });

    it('renders list of skeletons', () => {
      render(
        <div>
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-8 w-full mb-2" data-testid={`item-${i}`} />
          ))}
        </div>
      );
      expect(screen.getByTestId('item-1')).toBeInTheDocument();
      expect(screen.getByTestId('item-2')).toBeInTheDocument();
      expect(screen.getByTestId('item-3')).toBeInTheDocument();
    });

    it('renders table row skeleton', () => {
      render(
        <div className="flex gap-4">
          <Skeleton className="h-8 w-16" data-testid="cell-1" />
          <Skeleton className="h-8 w-32" data-testid="cell-2" />
          <Skeleton className="h-8 w-24" data-testid="cell-3" />
        </div>
      );
      expect(screen.getByTestId('cell-1')).toBeInTheDocument();
      expect(screen.getByTestId('cell-2')).toBeInTheDocument();
      expect(screen.getByTestId('cell-3')).toBeInTheDocument();
    });

    it('renders form skeleton', () => {
      render(
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" data-testid="input-1" />
          <Skeleton className="h-10 w-full" data-testid="input-2" />
          <Skeleton className="h-20 w-full" data-testid="textarea" />
          <Skeleton className="h-10 w-24" data-testid="button" />
        </div>
      );
      expect(screen.getByTestId('input-1')).toBeInTheDocument();
      expect(screen.getByTestId('input-2')).toBeInTheDocument();
      expect(screen.getByTestId('textarea')).toBeInTheDocument();
      expect(screen.getByTestId('button')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('renders without className', () => {
      render(<Skeleton data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
    });

    it('handles empty className string', () => {
      render(<Skeleton className="" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('bg-accent', 'animate-pulse', 'rounded-md');
    });

    it('handles very large dimensions', () => {
      render(<Skeleton className="h-screen w-screen" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('h-screen', 'w-screen');
    });

    it('handles very small dimensions', () => {
      render(<Skeleton className="h-1 w-1" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('h-1', 'w-1');
    });

    it('renders with inline styles', () => {
      render(<Skeleton style={{ width: '100px', height: '50px' }} data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveStyle({ width: '100px', height: '50px' });
    });

    it('handles null children gracefully', () => {
      render(<Skeleton data-testid="skeleton">{null}</Skeleton>);
      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('handles undefined children gracefully', () => {
      render(<Skeleton data-testid="skeleton">{undefined}</Skeleton>);
      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('renders with complex nested children', () => {
      render(
        <Skeleton data-testid="skeleton">
          <div>
            <span>Loading</span>
          </div>
        </Skeleton>
      );
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies responsive width classes', () => {
      render(<Skeleton className="w-full md:w-1/2 lg:w-1/3" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('w-full', 'md:w-1/2', 'lg:w-1/3');
    });

    it('applies responsive height classes', () => {
      render(<Skeleton className="h-8 md:h-12 lg:h-16" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('h-8', 'md:h-12', 'lg:h-16');
    });

    it('applies responsive border radius', () => {
      render(<Skeleton className="rounded-sm md:rounded-md lg:rounded-lg" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('rounded-sm', 'md:rounded-md', 'lg:rounded-lg');
    });

    it('hides on certain breakpoints', () => {
      render(<Skeleton className="block md:hidden" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('block', 'md:hidden');
    });
  });

  describe('Animation', () => {
    it('has pulse animation by default', () => {
      render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('animate-pulse');
    });

    it('can remove animation', () => {
      render(<Skeleton className="animate-none" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('animate-none');
    });

    it('can apply custom animation', () => {
      render(<Skeleton className="animate-bounce" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('animate-bounce');
    });

    it('can apply custom animation duration', () => {
      render(<Skeleton className="animate-pulse duration-1000" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('animate-pulse', 'duration-1000');
    });
  });

  describe('Spacing and Layout', () => {
    it('applies margin classes', () => {
      render(<Skeleton className="m-4" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('m-4');
    });

    it('applies padding classes', () => {
      render(<Skeleton className="p-4" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('p-4');
    });

    it('applies flex properties', () => {
      render(<Skeleton className="flex-1" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('flex-1');
    });

    it('applies grid properties', () => {
      render(<Skeleton className="col-span-2" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('col-span-2');
    });

    it('applies absolute positioning', () => {
      render(<Skeleton className="absolute top-0 left-0" data-testid="skeleton" />);
      const skeleton = screen.getByTestId('skeleton');
      expect(skeleton).toHaveClass('absolute', 'top-0', 'left-0');
    });
  });

  describe('Performance', () => {
    it('renders many skeletons efficiently', () => {
      render(
        <div>
          {Array.from({ length: 50 }).map((_, i) => (
            <Skeleton key={i} data-testid={`skeleton-${i}`} className="h-4 w-full mb-2" />
          ))}
        </div>
      );
      expect(screen.getByTestId('skeleton-0')).toBeInTheDocument();
      expect(screen.getByTestId('skeleton-25')).toBeInTheDocument();
      expect(screen.getByTestId('skeleton-49')).toBeInTheDocument();
    });

    it('handles rapid re-renders', () => {
      const { rerender } = render(<Skeleton data-testid="skeleton" className="h-4" />);
      
      for (let i = 0; i < 10; i++) {
        rerender(<Skeleton data-testid="skeleton" className={`h-${i + 4}`} />);
      }
      
      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
    });

    it('cleans up properly on unmount', () => {
      const { unmount } = render(<Skeleton data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toBeInTheDocument();
      
      unmount();
      expect(screen.queryByTestId('skeleton')).not.toBeInTheDocument();
    });
  });

  describe('Dark Mode Support', () => {
    it('applies dark mode classes', () => {
      render(<Skeleton className="dark:bg-gray-700" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('dark:bg-gray-700');
    });

    it('applies dark mode with opacity', () => {
      render(<Skeleton className="dark:bg-opacity-20" data-testid="skeleton" />);
      expect(screen.getByTestId('skeleton')).toHaveClass('dark:bg-opacity-20');
    });
  });

  describe('Integration with Other Components', () => {
    it('works inside a card component', () => {
      render(
        <div className="card">
          <Skeleton className="h-[125px] w-[250px]" data-testid="card-image" />
          <Skeleton className="h-4 w-[250px] mt-2" data-testid="card-title" />
        </div>
      );
      expect(screen.getByTestId('card-image')).toBeInTheDocument();
      expect(screen.getByTestId('card-title')).toBeInTheDocument();
    });

    it('works in a flex layout', () => {
      render(
        <div className="flex gap-4">
          <Skeleton className="h-12 w-12 rounded-full" data-testid="flex-item-1" />
          <Skeleton className="flex-1 h-12" data-testid="flex-item-2" />
        </div>
      );
      expect(screen.getByTestId('flex-item-1')).toBeInTheDocument();
      expect(screen.getByTestId('flex-item-2')).toBeInTheDocument();
    });

    it('works in a grid layout', () => {
      render(
        <div className="grid grid-cols-3 gap-4">
          <Skeleton data-testid="grid-1" />
          <Skeleton data-testid="grid-2" />
          <Skeleton data-testid="grid-3" />
        </div>
      );
      expect(screen.getByTestId('grid-1')).toBeInTheDocument();
      expect(screen.getByTestId('grid-2')).toBeInTheDocument();
      expect(screen.getByTestId('grid-3')).toBeInTheDocument();
    });
  });
});
