import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
} from '../../ui/empty';

describe('Empty Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toBeInTheDocument();
    });

    it('renders with children', () => {
      render(
        <Empty>
          <div>Empty state content</div>
        </Empty>
      );
      expect(screen.getByText('Empty state content')).toBeInTheDocument();
    });

    it('renders as a div element', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty?.tagName).toBe('DIV');
    });

    it('has correct data-slot attribute', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('data-slot', 'empty');
    });

    it('renders all sub-components together', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">Icon</EmptyMedia>
            <EmptyTitle>Title</EmptyTitle>
            <EmptyDescription>Description</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>Content</EmptyContent>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-header"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-icon"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-title"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-description"]')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="empty-content"]')).toBeInTheDocument();
    });
  });

  describe('Default Styling', () => {
    it('applies default container classes', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('flex', 'min-w-0', 'flex-1', 'flex-col', 'items-center', 'justify-center');
    });

    it('applies text-center class', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('text-center');
    });

    it('applies rounded-lg class', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('rounded-lg');
    });

    it('applies border-dashed class', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('border-dashed');
    });

    it('applies padding classes', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('p-6', 'md:p-12');
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      const { container } = render(<Empty className="custom-class" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('custom-class');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(<Empty className="custom-class" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('flex', 'custom-class');
    });

    it('accepts border class for outline variant', () => {
      const { container } = render(<Empty className="border" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('border');
    });

    it('accepts background classes', () => {
      const { container } = render(<Empty className="bg-card" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('bg-card');
    });

    it('accepts min-width classes', () => {
      const { container } = render(<Empty className="min-w-full" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('min-w-full');
    });
  });

  describe('EmptyHeader Component', () => {
    it('renders EmptyHeader', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader>Header content</EmptyHeader>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-header"]')).toBeInTheDocument();
      expect(screen.getByText('Header content')).toBeInTheDocument();
    });

    it('applies default header classes', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader>Header</EmptyHeader>
        </Empty>
      );
      const header = container.querySelector('[data-slot="empty-header"]');
      expect(header).toHaveClass('flex', 'max-w-sm', 'flex-col', 'items-center', 'gap-2', 'text-center');
    });

    it('accepts custom className for header', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader className="custom-header">Header</EmptyHeader>
        </Empty>
      );
      const header = container.querySelector('[data-slot="empty-header"]');
      expect(header).toHaveClass('custom-header');
    });
  });

  describe('EmptyMedia Component', () => {
    it('renders EmptyMedia with default variant', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia>Media</EmptyMedia>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-icon"]')).toBeInTheDocument();
      expect(screen.getByText('Media')).toBeInTheDocument();
    });

    it('applies default variant classes', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia>Media</EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('bg-transparent');
    });

    it('renders with icon variant', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon">Icon</EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveAttribute('data-variant', 'icon');
      expect(media).toHaveClass('bg-accent', 'text-foreground');
    });

    it('applies icon variant size classes', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon">Icon</EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('size-10', 'rounded-lg');
    });

    it('accepts custom className for media', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia className="custom-media">Media</EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('custom-media');
    });

    it('applies svg styles for icons', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon">
            <svg>Icon</svg>
          </EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('[&_svg]:pointer-events-none', '[&_svg]:shrink-0');
    });
  });

  describe('EmptyTitle Component', () => {
    it('renders EmptyTitle', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle>Empty Title</EmptyTitle>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-title"]')).toBeInTheDocument();
      expect(screen.getByText('Empty Title')).toBeInTheDocument();
    });

    it('applies default title classes', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle>Title</EmptyTitle>
        </Empty>
      );
      const title = container.querySelector('[data-slot="empty-title"]');
      expect(title).toHaveClass('text-lg', 'font-medium', 'tracking-tight');
    });

    it('accepts custom className for title', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle className="custom-title">Title</EmptyTitle>
        </Empty>
      );
      const title = container.querySelector('[data-slot="empty-title"]');
      expect(title).toHaveClass('custom-title');
    });
  });

  describe('EmptyDescription Component', () => {
    it('renders EmptyDescription', () => {
      const { container } = render(
        <Empty>
          <EmptyDescription>Description text</EmptyDescription>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-description"]')).toBeInTheDocument();
      expect(screen.getByText('Description text')).toBeInTheDocument();
    });

    it('applies default description classes', () => {
      const { container } = render(
        <Empty>
          <EmptyDescription>Description</EmptyDescription>
        </Empty>
      );
      const description = container.querySelector('[data-slot="empty-description"]');
      expect(description).toHaveClass('text-muted-foreground', 'text-sm/relaxed');
    });

    it('applies link styling classes', () => {
      const { container } = render(
        <Empty>
          <EmptyDescription>Description</EmptyDescription>
        </Empty>
      );
      const description = container.querySelector('[data-slot="empty-description"]');
      expect(description).toHaveClass('[&>a]:underline', '[&>a]:underline-offset-4');
    });

    it('accepts custom className for description', () => {
      const { container } = render(
        <Empty>
          <EmptyDescription className="custom-description">Description</EmptyDescription>
        </Empty>
      );
      const description = container.querySelector('[data-slot="empty-description"]');
      expect(description).toHaveClass('custom-description');
    });

    it('renders with anchor links', () => {
      render(
        <Empty>
          <EmptyDescription>
            Need help? <a href="#">Contact support</a>
          </EmptyDescription>
        </Empty>
      );
      const link = screen.getByRole('link', { name: /contact support/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '#');
    });
  });

  describe('EmptyContent Component', () => {
    it('renders EmptyContent', () => {
      const { container } = render(
        <Empty>
          <EmptyContent>Content</EmptyContent>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-content"]')).toBeInTheDocument();
      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('applies default content classes', () => {
      const { container } = render(
        <Empty>
          <EmptyContent>Content</EmptyContent>
        </Empty>
      );
      const content = container.querySelector('[data-slot="empty-content"]');
      expect(content).toHaveClass('flex', 'w-full', 'max-w-sm', 'min-w-0', 'flex-col', 'items-center', 'gap-4');
    });

    it('accepts custom className for content', () => {
      const { container } = render(
        <Empty>
          <EmptyContent className="custom-content">Content</EmptyContent>
        </Empty>
      );
      const content = container.querySelector('[data-slot="empty-content"]');
      expect(content).toHaveClass('custom-content');
    });
  });

  describe('HTML Attributes', () => {
    it('forwards data attributes', () => {
      const { container } = render(<Empty data-testid="empty-test" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('data-testid', 'empty-test');
    });

    it('forwards id attribute', () => {
      const { container } = render(<Empty id="custom-empty" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('id', 'custom-empty');
    });

    it('forwards style prop', () => {
      const { container } = render(<Empty style={{ background: 'red' }} />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveStyle({ background: 'red' });
    });

    it('forwards role attribute', () => {
      const { container } = render(<Empty role="status" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('role', 'status');
    });

    it('forwards aria-label', () => {
      const { container } = render(<Empty aria-label="Empty state" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('aria-label', 'Empty state');
    });
  });

  describe('Accessibility', () => {
    it('supports semantic HTML structure', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Title</EmptyTitle>
            <EmptyDescription>Description</EmptyDescription>
          </EmptyHeader>
        </Empty>
      );
      expect(container.querySelector('[data-slot="empty-header"]')).toBeInTheDocument();
    });

    it('supports role attribute for empty state', () => {
      const { container } = render(<Empty role="status" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('role', 'status');
    });

    it('supports aria-label for screen readers', () => {
      const { container } = render(<Empty aria-label="No results found" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveAttribute('aria-label', 'No results found');
    });

    it('maintains text-center for readability', () => {
      const { container } = render(<Empty>Content</Empty>);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('text-center');
    });

    it('supports keyboard navigation for interactive content', async () => {
      const handleClick = vi.fn();
      render(
        <Empty>
          <EmptyContent>
            <button onClick={handleClick}>Action</button>
          </EmptyContent>
        </Empty>
      );
      
      const button = screen.getByRole('button', { name: /action/i });
      await userEvent.tab();
      expect(button).toHaveFocus();
    });
  });

  describe('Compound Component Composition', () => {
    it('renders complete empty state structure', () => {
      const { container } = render(
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">Icon</EmptyMedia>
            <EmptyTitle>No Projects</EmptyTitle>
            <EmptyDescription>Create your first project</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <button>Create Project</button>
          </EmptyContent>
        </Empty>
      );
      
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
      expect(screen.getByText('No Projects')).toBeInTheDocument();
      expect(screen.getByText('Create your first project')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /create project/i })).toBeInTheDocument();
    });

    it('allows flexible component ordering', () => {
      const { container } = render(
        <Empty>
          <EmptyContent>
            <button>Action</button>
          </EmptyContent>
          <EmptyHeader>
            <EmptyTitle>Title</EmptyTitle>
          </EmptyHeader>
        </Empty>
      );
      
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
    });

    it('supports partial composition', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle>Only Title</EmptyTitle>
        </Empty>
      );
      
      expect(screen.getByText('Only Title')).toBeInTheDocument();
    });

    it('supports nested custom components', () => {
      render(
        <Empty>
          <EmptyContent>
            <div>
              <button>Button 1</button>
              <button>Button 2</button>
            </div>
          </EmptyContent>
        </Empty>
      );
      
      expect(screen.getByRole('button', { name: /button 1/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /button 2/i })).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty children gracefully', () => {
      const { container } = render(<Empty>{null}</Empty>);
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
    });

    it('handles undefined children', () => {
      const { container } = render(<Empty>{undefined}</Empty>);
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
    });

    it('handles very long text content', () => {
      const longText = 'Lorem ipsum '.repeat(50);
      render(
        <Empty>
          <EmptyDescription>{longText}</EmptyDescription>
        </Empty>
      );
      expect(screen.getByText(/Lorem ipsum/)).toBeInTheDocument();
    });

    it('handles special characters in text', () => {
      render(
        <Empty>
          <EmptyTitle>Special &amp; Characters &lt;&gt; &quot;Test&quot;</EmptyTitle>
        </Empty>
      );
      expect(screen.getByText(/Special & Characters/)).toBeInTheDocument();
    });

    it('handles multiple EmptyMedia components', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon">Icon 1</EmptyMedia>
          <EmptyMedia variant="default">Icon 2</EmptyMedia>
        </Empty>
      );
      
      const mediaElements = container.querySelectorAll('[data-slot="empty-icon"]');
      expect(mediaElements).toHaveLength(2);
    });

    it('handles null className', () => {
      const { container } = render(<Empty className={null as any} />);
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies responsive padding classes', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('p-6', 'md:p-12');
    });

    it('accepts responsive custom classes', () => {
      const { container } = render(<Empty className="min-w-full sm:min-w-2xl" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('min-w-full', 'sm:min-w-2xl');
    });

    it('supports responsive text sizing', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle className="text-base md:text-lg">Title</EmptyTitle>
        </Empty>
      );
      const title = container.querySelector('[data-slot="empty-title"]');
      expect(title).toHaveClass('text-base', 'md:text-lg');
    });
  });

  describe('Variant Combinations', () => {
    it('renders outline variant with border', () => {
      const { container } = render(
        <Empty className="border border-dashed">
          <EmptyTitle>Outline Empty</EmptyTitle>
        </Empty>
      );
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('border', 'border-dashed');
    });

    it('renders with background gradient', () => {
      const { container } = render(
        <Empty style={{ background: 'linear-gradient(...)' }}>
          <EmptyTitle>Background Empty</EmptyTitle>
        </Empty>
      );
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveStyle({ background: 'linear-gradient(...)' });
    });

    it('renders with avatar media', () => {
      render(
        <Empty>
          <EmptyMedia variant="default">
            <div data-testid="avatar">Avatar</div>
          </EmptyMedia>
        </Empty>
      );
      expect(screen.getByTestId('avatar')).toBeInTheDocument();
    });

    it('renders with icon media', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon">
            <svg data-testid="icon">Icon</svg>
          </EmptyMedia>
        </Empty>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('bg-accent');
    });
  });

  describe('Spacing and Layout', () => {
    it('applies flex layout classes', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('flex', 'flex-col', 'items-center', 'justify-center');
    });

    it('applies gap spacing', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('gap-6');
    });

    it('applies min-width constraint', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('min-w-0');
    });

    it('applies text-balance utility', () => {
      const { container } = render(<Empty />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('text-balance');
    });
  });

  describe('Performance', () => {
    it('renders efficiently with minimal props', () => {
      const startTime = performance.now();
      render(<Empty />);
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('renders efficiently with full composition', () => {
      const startTime = performance.now();
      render(
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">Icon</EmptyMedia>
            <EmptyTitle>Title</EmptyTitle>
            <EmptyDescription>Description</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>Content</EmptyContent>
        </Empty>
      );
      const endTime = performance.now();
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('does not cause unnecessary re-renders', () => {
      const renderSpy = vi.fn();
      const TestComponent = () => {
        renderSpy();
        return <Empty>Content</Empty>;
      };

      const { rerender } = render(<TestComponent />);
      rerender(<TestComponent />);
      
      expect(renderSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('Dark Mode Support', () => {
    it('accepts dark mode classes', () => {
      const { container } = render(<Empty className="bg-card dark:bg-card-dark" />);
      const empty = container.querySelector('[data-slot="empty"]');
      expect(empty).toHaveClass('bg-card', 'dark:bg-card-dark');
    });

    it('supports dark mode for EmptyMedia icon variant', () => {
      const { container } = render(
        <Empty>
          <EmptyMedia variant="icon" className="dark:bg-accent-dark">Icon</EmptyMedia>
        </Empty>
      );
      const media = container.querySelector('[data-slot="empty-icon"]');
      expect(media).toHaveClass('dark:bg-accent-dark');
    });

    it('supports dark mode text colors', () => {
      const { container } = render(
        <Empty>
          <EmptyTitle className="dark:text-foreground-dark">Title</EmptyTitle>
        </Empty>
      );
      const title = container.querySelector('[data-slot="empty-title"]');
      expect(title).toHaveClass('dark:text-foreground-dark');
    });
  });

  describe('Integration Patterns', () => {
    it('integrates with Button components', () => {
      render(
        <Empty>
          <EmptyContent>
            <button>Primary Action</button>
            <button>Secondary Action</button>
          </EmptyContent>
        </Empty>
      );
      
      expect(screen.getByRole('button', { name: /primary action/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /secondary action/i })).toBeInTheDocument();
    });

    it('integrates with InputGroup components', () => {
      render(
        <Empty>
          <EmptyContent>
            <input placeholder="Search..." />
          </EmptyContent>
        </Empty>
      );
      
      expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
    });

    it('integrates with Avatar components', () => {
      render(
        <Empty>
          <EmptyMedia variant="default">
            <div data-testid="avatar-component">Avatar</div>
          </EmptyMedia>
        </Empty>
      );
      
      expect(screen.getByTestId('avatar-component')).toBeInTheDocument();
    });

    it('integrates with multiple action buttons in flex layout', () => {
      render(
        <Empty>
          <EmptyContent>
            <div className="flex gap-2">
              <button>Action 1</button>
              <button>Action 2</button>
            </div>
          </EmptyContent>
        </Empty>
      );
      
      expect(screen.getByRole('button', { name: /action 1/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /action 2/i })).toBeInTheDocument();
    });
  });

  describe('Event Handling', () => {
    it('handles onClick on empty container', async () => {
      const handleClick = vi.fn();
      const { container } = render(<Empty onClick={handleClick}>Content</Empty>);
      const empty = container.querySelector('[data-slot="empty"]');
      
      await userEvent.click(empty!);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles button clicks inside EmptyContent', async () => {
      const handleClick = vi.fn();
      render(
        <Empty>
          <EmptyContent>
            <button onClick={handleClick}>Click me</button>
          </EmptyContent>
        </Empty>
      );
      
      await userEvent.click(screen.getByRole('button', { name: /click me/i }));
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles link clicks inside EmptyDescription', async () => {
      const handleClick = vi.fn();
      render(
        <Empty>
          <EmptyDescription>
            <a href="#" onClick={handleClick}>Link</a>
          </EmptyDescription>
        </Empty>
      );
      
      await userEvent.click(screen.getByRole('link', { name: /link/i }));
      
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('Conditional Rendering', () => {
    it('renders when condition is true', () => {
      const isEmpty = true;
      const { container } = render(
        <div>
          {isEmpty && <Empty>No data</Empty>}
        </div>
      );
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();
    });

    it('does not render when condition is false', () => {
      const isEmpty = false;
      const { container } = render(
        <div>
          {isEmpty && <Empty>No data</Empty>}
        </div>
      );
      expect(container.querySelector('[data-slot="empty"]')).not.toBeInTheDocument();
    });

    it('toggles between content and empty state', () => {
      const { rerender, container } = render(
        <div>
          {true ? <Empty>Empty</Empty> : <div>Data</div>}
        </div>
      );
      expect(container.querySelector('[data-slot="empty"]')).toBeInTheDocument();

      rerender(
        <div>
          {false ? <Empty>Empty</Empty> : <div>Data</div>}
        </div>
      );
      expect(container.querySelector('[data-slot="empty"]')).not.toBeInTheDocument();
      expect(screen.getByText('Data')).toBeInTheDocument();
    });
  });
});
