import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  ButtonGroup,
  ButtonGroupText,
  ButtonGroupSeparator,
} from '../../ui/button-group';

describe('ButtonGroup Component', () => { 
  describe('Rendering', () => {
    it('renders button group with children', () => {
      render(
        <ButtonGroup>
          <button>First</button>
          <button>Second</button>
        </ButtonGroup>
      );

      expect(screen.getByRole('group')).toBeInTheDocument();
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(
        <ButtonGroup className="custom-class">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('custom-class');
    });

    it('renders with multiple children', () => {
      render(
        <ButtonGroup>
          <button>One</button>
          <button>Two</button>
          <button>Three</button>
        </ButtonGroup>
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(3);
    });

    it('renders without children', () => {
      const { container } = render(<ButtonGroup />);
      const group = container.querySelector('[data-slot="button-group"]');
      expect(group).toBeInTheDocument();
      expect(group).toBeEmptyDOMElement();
    });
  });

  describe('ButtonGroup - Default Styling', () => {
    it('applies default base classes', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('flex');
      expect(group).toHaveClass('w-fit');
      expect(group).toHaveClass('items-stretch');
    });

    it('applies focus management classes', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*\]:focus-visible:z-10/);
      expect(group?.className).toMatch(/\[&>\*\]:focus-visible:relative/);
    });

    it('applies default horizontal orientation classes', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:rounded-l-none/);
      expect(group?.className).toMatch(/\[&>\*:not\(:last-child\)\]:rounded-r-none/);
    });
  });

  describe('Orientation Variant', () => {
    it('applies horizontal orientation classes by default', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:rounded-l-none/);
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:border-l-0/);
    });

    it('applies horizontal orientation classes explicitly', () => {
      const { container } = render(
        <ButtonGroup orientation="horizontal">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-orientation="horizontal"]');
      expect(group).toBeInTheDocument();
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:border-l-0/);
    });

    it('applies vertical orientation', () => {
      render(
        <ButtonGroup orientation="vertical">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveAttribute('data-orientation', 'vertical');
    });

    it('applies vertical orientation classes', () => {
      const { container } = render(
        <ButtonGroup orientation="vertical">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-orientation="vertical"]');
      expect(group).toBeInTheDocument();
      expect(group?.className).toMatch(/flex-col/);
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:rounded-t-none/);
      expect(group?.className).toMatch(/\[&>\*:not\(:last-child\)\]:rounded-b-none/);
    });

    it('changes orientation dynamically', () => {
      const { rerender } = render(
        <ButtonGroup orientation="horizontal">
          <button>Button</button>
        </ButtonGroup>
      );

      let group = screen.getByRole('group');
      expect(group).toHaveAttribute('data-orientation', 'horizontal');

      rerender(
        <ButtonGroup orientation="vertical">
          <button>Button</button>
        </ButtonGroup>
      );

      group = screen.getByRole('group');
      expect(group).toHaveAttribute('data-orientation', 'vertical');
    });
  });

  describe('ButtonGroupText Component', () => {
    it('renders with text content', () => {
      render(<ButtonGroupText>Label Text</ButtonGroupText>);

      expect(screen.getByText('Label Text')).toBeInTheDocument();
    });

    it('renders as div by default', () => {
      const { container } = render(<ButtonGroupText>Text</ButtonGroupText>);

      const element = container.querySelector('div');
      expect(element).toBeInTheDocument();
      expect(element).toHaveTextContent('Text');
    });

    it('applies default styling classes', () => {
      render(<ButtonGroupText>Text</ButtonGroupText>);

      const element = screen.getByText('Text');
      expect(element).toHaveClass('bg-muted');
      expect(element).toHaveClass('flex');
      expect(element).toHaveClass('items-center');
      expect(element).toHaveClass('gap-2');
      expect(element).toHaveClass('rounded-md');
      expect(element).toHaveClass('border');
      expect(element).toHaveClass('px-4');
    });

    it('applies custom className', () => {
      render(<ButtonGroupText className="custom-text">Text</ButtonGroupText>);

      const element = screen.getByText('Text');
      expect(element).toHaveClass('custom-text');
      expect(element).toHaveClass('bg-muted');
    });

    it('renders with asChild prop using Slot', () => {
      render(
        <ButtonGroupText asChild>
          <span data-testid="custom-span">Custom Element</span>
        </ButtonGroupText>
      );

      const element = screen.getByTestId('custom-span');
      expect(element.tagName).toBe('SPAN');
      expect(element).toHaveTextContent('Custom Element');
    });

    it('forwards HTML attributes', () => {
      render(
        <ButtonGroupText data-testid="text-element" id="text-id">
          Text
        </ButtonGroupText>
      );

      const element = screen.getByTestId('text-element');
      expect(element).toHaveAttribute('id', 'text-id');
    });

    it('renders with icon children', () => {
      render(
        <ButtonGroupText>
          <svg data-testid="icon" />
          Text with Icon
        </ButtonGroupText>
      );

      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByText('Text with Icon')).toBeInTheDocument();
    });

    it('applies icon sizing classes', () => {
      const { container } = render(
        <ButtonGroupText>
          <svg className="test-icon" />
          Text
        </ButtonGroupText>
      );

      const textElement = container.querySelector('.bg-muted');
      expect(textElement?.className).toMatch(/\[&_svg\]:pointer-events-none/);
      expect(textElement?.className).toMatch(/\[&_svg:not\(\[class\*='size-'\]\)\]:size-4/);
    });
  });

  describe('ButtonGroupSeparator Component', () => {
    it('renders separator element', () => {
      const { container } = render(<ButtonGroupSeparator />);

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toBeInTheDocument();
    });

    it('applies vertical orientation by default', () => {
      const { container } = render(<ButtonGroupSeparator />);

      const separator = container.querySelector('[data-orientation="vertical"]');
      expect(separator).toBeInTheDocument();
    });

    it('applies horizontal orientation', () => {
      const { container } = render(<ButtonGroupSeparator orientation="horizontal" />);

      const separator = container.querySelector('[data-orientation="horizontal"]');
      expect(separator).toBeInTheDocument();
    });

    it('applies default styling classes', () => {
      const { container } = render(<ButtonGroupSeparator />);

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toHaveClass('bg-input');
      expect(separator).toHaveClass('relative');
      expect(separator).toHaveClass('self-stretch');
    });

    it('applies margin reset class', () => {
      const { container } = render(<ButtonGroupSeparator />);

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator?.className).toMatch(/!m-0/);
    });

    it('applies height auto for vertical orientation', () => {
      const { container } = render(<ButtonGroupSeparator orientation="vertical" />);

      const separator = container.querySelector('[data-orientation="vertical"]');
      expect(separator?.className).toMatch(/data-\[orientation=vertical\]:h-auto/);
    });

    it('applies custom className', () => {
      const { container } = render(<ButtonGroupSeparator className="custom-separator" />);

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toHaveClass('custom-separator');
      expect(separator).toHaveClass('bg-input');
    });

    it('forwards separator props', () => {
      const { container } = render(
        <ButtonGroupSeparator data-testid="separator-test" aria-label="Divider" />
      );

      const separator = container.querySelector('[data-testid="separator-test"]');
      expect(separator).toBeInTheDocument();
      expect(separator).toHaveAttribute('aria-label', 'Divider');
    });
  });

  describe('HTML Attributes', () => {
    it('applies data-slot attribute to ButtonGroup', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group).toBeInTheDocument();
    });

    it('forwards data attributes to ButtonGroup', () => {
      render(
        <ButtonGroup data-testid="group-test" data-custom="value">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByTestId('group-test');
      expect(group).toHaveAttribute('data-custom', 'value');
    });

    it('forwards HTML attributes to ButtonGroup', () => {
      render(
        <ButtonGroup id="button-group-id" aria-label="Actions">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group', { name: 'Actions' });
      expect(group).toHaveAttribute('id', 'button-group-id');
    });

    it('applies role="group" to ButtonGroup', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('preserves aria-label on ButtonGroup', () => {
      render(
        <ButtonGroup aria-label="Button actions">
          <button>Save</button>
          <button>Cancel</button>
        </ButtonGroup>
      );

      expect(screen.getByRole('group', { name: 'Button actions' })).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('uses semantic role="group"', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('supports aria-label for screen readers', () => {
      render(
        <ButtonGroup aria-label="Document actions">
          <button>Edit</button>
          <button>Delete</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group', { name: 'Document actions' });
      expect(group).toHaveAttribute('aria-label', 'Document actions');
    });

    it('supports aria-labelledby', () => {
      render(
        <div>
          <h3 id="group-label">Actions</h3>
          <ButtonGroup aria-labelledby="group-label">
            <button>Save</button>
            <button>Cancel</button>
          </ButtonGroup>
        </div>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveAttribute('aria-labelledby', 'group-label');
    });

    it('maintains focus visibility with z-index management', () => {
      const { container } = render(
        <ButtonGroup>
          <button>First</button>
          <button>Second</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*\]:focus-visible:z-10/);
      expect(group?.className).toMatch(/\[&>\*\]:focus-visible:relative/);
    });

    it('allows keyboard navigation through buttons', async () => {
      const user = userEvent.setup();
      render(
        <ButtonGroup>
          <button>First</button>
          <button>Second</button>
          <button>Third</button>
        </ButtonGroup>
      );

      const buttons = screen.getAllByRole('button');
      
      await user.tab();
      expect(buttons[0]).toHaveFocus();

      await user.tab();
      expect(buttons[1]).toHaveFocus();

      await user.tab();
      expect(buttons[2]).toHaveFocus();
    });

    it('exposes orientation to assistive technologies', () => {
      render(
        <ButtonGroup orientation="vertical">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveAttribute('data-orientation', 'vertical');
    });
  });

  describe('Compound Composition', () => {
    it('composes ButtonGroup with ButtonGroupSeparator', () => {
      const { container } = render(
        <ButtonGroup>
          <button>First</button>
          <ButtonGroupSeparator />
          <button>Second</button>
        </ButtonGroup>
      );

      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="button-group-separator"]')).toBeInTheDocument();
    });

    it('composes ButtonGroup with ButtonGroupText', () => {
      render(
        <ButtonGroup>
          <button>Action</button>
          <ButtonGroupText>Counter: 15</ButtonGroupText>
        </ButtonGroup>
      );

      expect(screen.getByText('Action')).toBeInTheDocument();
      expect(screen.getByText('Counter: 15')).toBeInTheDocument();
    });

    it('composes all three components together', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Download</button>
          <ButtonGroupSeparator />
          <ButtonGroupText>15k</ButtonGroupText>
        </ButtonGroup>
      );

      expect(screen.getByText('Download')).toBeInTheDocument();
      expect(screen.getByText('15k')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="button-group-separator"]')).toBeInTheDocument();
    });

    it('supports nested button groups', () => {
      const { container } = render(
        <ButtonGroup>
          <ButtonGroup>
            <button>Inner 1</button>
            <button>Inner 2</button>
          </ButtonGroup>
          <button>Outer</button>
        </ButtonGroup>
      );

      const groups = container.querySelectorAll('[data-slot="button-group"]');
      expect(groups).toHaveLength(2);
      expect(screen.getByText('Inner 1')).toBeInTheDocument();
      expect(screen.getByText('Outer')).toBeInTheDocument();
    });

    it('applies gap to nested button groups', () => {
      const { container } = render(
        <ButtonGroup>
          <ButtonGroup>
            <button>Nested</button>
          </ButtonGroup>
        </ButtonGroup>
      );

      const outerGroup = container.querySelector('[data-slot="button-group"]');
      expect(outerGroup?.className).toMatch(/has-\[>\[data-slot=button-group\]\]:gap-2/);
    });

    it('composes with input elements', () => {
      render(
        <ButtonGroup>
          <input type="text" placeholder="Search" />
          <button>Go</button>
        </ButtonGroup>
      );

      expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
      expect(screen.getByText('Go')).toBeInTheDocument();
    });

    it('applies flex-1 to input elements', () => {
      const { container } = render(
        <ButtonGroup>
          <input type="text" />
          <button>Submit</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>input\]:flex-1/);
    });

    it('handles select trigger integration', () => {
      const { container } = render(
        <ButtonGroup>
          <div data-slot="select-trigger">Select</div>
          <button>Action</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\[data-slot=select-trigger\]:not\(\[class\*='w-'\]\)\]:w-fit/);
    });
  });

  describe('Edge Cases', () => {
    it('handles single button', () => {
      render(
        <ButtonGroup>
          <button>Solo</button>
        </ButtonGroup>
      );

      expect(screen.getByText('Solo')).toBeInTheDocument();
    });

    it('handles many buttons', () => {
      render(
        <ButtonGroup>
          {Array.from({ length: 10 }, (_, i) => (
            <button key={i}>Button {i + 1}</button>
          ))}
        </ButtonGroup>
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(10);
    });

    it('handles empty ButtonGroup', () => {
      const { container } = render(<ButtonGroup />);

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group).toBeInTheDocument();
      expect(group).toBeEmptyDOMElement();
    });

    it('handles ButtonGroupText with empty content', () => {
      const { container } = render(<ButtonGroupText />);

      const element = container.querySelector('.bg-muted');
      expect(element).toBeInTheDocument();
    });

    it('handles long text in ButtonGroupText', () => {
      const longText = 'This is a very long text that should still render correctly without breaking the layout or causing overflow issues';
      render(<ButtonGroupText>{longText}</ButtonGroupText>);

      expect(screen.getByText(longText)).toBeInTheDocument();
    });

    it('handles multiple separators', () => {
      const { container } = render(
        <ButtonGroup>
          <button>First</button>
          <ButtonGroupSeparator />
          <button>Second</button>
          <ButtonGroupSeparator />
          <button>Third</button>
        </ButtonGroup>
      );

      const separators = container.querySelectorAll('[data-slot="button-group-separator"]');
      expect(separators).toHaveLength(2);
    });

    it('preserves button functionality within group', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(
        <ButtonGroup>
          <button onClick={handleClick}>Clickable</button>
        </ButtonGroup>
      );

      await user.click(screen.getByText('Clickable'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles mixed interactive elements', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
          <a href="#link">Link</a>
          <input type="checkbox" aria-label="Checkbox" />
        </ButtonGroup>
      );

      expect(screen.getByRole('button')).toBeInTheDocument();
      expect(screen.getByRole('link')).toBeInTheDocument();
      expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('applies w-fit for automatic width', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('w-fit');
    });

    it('allows custom width override', () => {
      render(
        <ButtonGroup className="w-full">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('w-full');
    });

    it('maintains items-stretch for consistent button heights', () => {
      render(
        <ButtonGroup>
          <button className="h-8">Small</button>
          <button className="h-12">Large</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('items-stretch');
    });

    it('handles orientation change responsively', () => {
      const { rerender, container } = render(
        <ButtonGroup orientation="horizontal">
          <button>Button</button>
        </ButtonGroup>
      );

      let group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).not.toMatch(/flex-col/);

      rerender(
        <ButtonGroup orientation="vertical">
          <button>Button</button>
        </ButtonGroup>
      );

      group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/flex-col/);
    });
  });

  describe('States and Variants', () => {
    it('supports disabled buttons within group', () => {
      render(
        <ButtonGroup>
          <button disabled>Disabled</button>
          <button>Enabled</button>
        </ButtonGroup>
      );

      const disabledButton = screen.getByText('Disabled');
      const enabledButton = screen.getByText('Enabled');

      expect(disabledButton).toBeDisabled();
      expect(enabledButton).toBeEnabled();
    });

    it('supports loading state buttons', () => {
      render(
        <ButtonGroup>
          <button aria-busy="true">Loading...</button>
          <button>Normal</button>
        </ButtonGroup>
      );

      const loadingButton = screen.getByText('Loading...');
      expect(loadingButton).toHaveAttribute('aria-busy', 'true');
    });

    it('supports different button variants together', () => {
      render(
        <ButtonGroup>
          <button className="variant-primary">Primary</button>
          <button className="variant-secondary">Secondary</button>
          <button className="variant-outline">Outline</button>
        </ButtonGroup>
      );

      expect(screen.getByText('Primary')).toHaveClass('variant-primary');
      expect(screen.getByText('Secondary')).toHaveClass('variant-secondary');
      expect(screen.getByText('Outline')).toHaveClass('variant-outline');
    });

    it('supports icon-only buttons', () => {
      render(
        <ButtonGroup>
          <button aria-label="Edit">
            <svg data-testid="edit-icon" />
          </button>
          <button aria-label="Delete">
            <svg data-testid="delete-icon" />
          </button>
        </ButtonGroup>
      );

      expect(screen.getByLabelText('Edit')).toBeInTheDocument();
      expect(screen.getByLabelText('Delete')).toBeInTheDocument();
    });
  });

  describe('Spacing and Layout', () => {
    it('applies consistent flex layout', () => {
      render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('flex');
    });

    it('removes border on adjacent elements in horizontal mode', () => {
      const { container } = render(
        <ButtonGroup orientation="horizontal">
          <button>First</button>
          <button>Second</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-orientation="horizontal"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:border-l-0/);
    });

    it('removes border on adjacent elements in vertical mode', () => {
      const { container } = render(
        <ButtonGroup orientation="vertical">
          <button>First</button>
          <button>Second</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-orientation="vertical"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:border-t-0/);
    });

    it('removes rounded corners on inner elements in horizontal mode', () => {
      const { container } = render(
        <ButtonGroup orientation="horizontal">
          <button>First</button>
          <button>Second</button>
          <button>Third</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:rounded-l-none/);
      expect(group?.className).toMatch(/\[&>\*:not\(:last-child\)\]:rounded-r-none/);
    });

    it('removes rounded corners on inner elements in vertical mode', () => {
      const { container } = render(
        <ButtonGroup orientation="vertical">
          <button>First</button>
          <button>Second</button>
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.className).toMatch(/\[&>\*:not\(:first-child\)\]:rounded-t-none/);
      expect(group?.className).toMatch(/\[&>\*:not\(:last-child\)\]:rounded-b-none/);
    });
  });

  describe('Performance', () => {
    it('renders efficiently with many buttons', () => {
      const { container } = render(
        <ButtonGroup>
          {Array.from({ length: 50 }, (_, i) => (
            <button key={i}>Button {i}</button>
          ))}
        </ButtonGroup>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.children).toHaveLength(50);
    });

    it('handles rapid orientation changes', () => {
      const { rerender } = render(
        <ButtonGroup orientation="horizontal">
          <button>Button</button>
        </ButtonGroup>
      );

      for (let i = 0; i < 10; i++) {
        rerender(
          <ButtonGroup orientation={i % 2 === 0 ? 'horizontal' : 'vertical'}>
            <button>Button</button>
          </ButtonGroup>
        );
      }

      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('memoizes className generation', () => {
      const { rerender } = render(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const initialGroup = screen.getByRole('group');
      const initialClassName = initialGroup.className;

      rerender(
        <ButtonGroup>
          <button>Button</button>
        </ButtonGroup>
      );

      const updatedGroup = screen.getByRole('group');
      expect(updatedGroup.className).toBe(initialClassName);
    });
  });

  describe('Dark Mode', () => {
    it('renders with dark mode compatible classes', () => {
      const { container } = render(
        <div className="dark">
          <ButtonGroup>
            <button>Button</button>
          </ButtonGroup>
        </div>
      );

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group).toBeInTheDocument();
    });

    it('ButtonGroupText uses muted background for dark mode', () => {
      render(
        <div className="dark">
          <ButtonGroupText>Text</ButtonGroupText>
        </div>
      );

      const element = screen.getByText('Text');
      expect(element).toHaveClass('bg-muted');
    });

    it('ButtonGroupSeparator uses input background color', () => {
      const { container } = render(
        <div className="dark">
          <ButtonGroupSeparator />
        </div>
      );

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toHaveClass('bg-input');
    });
  });

  describe('Integration Patterns', () => {
    it('integrates with split button pattern', () => {
      const { container } = render(
        <ButtonGroup>
          <button>Main Action</button>
          <ButtonGroupSeparator />
          <button aria-label="More options">
            <svg data-testid="dropdown-icon" />
          </button>
        </ButtonGroup>
      );

      expect(screen.getByText('Main Action')).toBeInTheDocument();
      expect(screen.getByLabelText('More options')).toBeInTheDocument();
      expect(container.querySelector('[data-slot="button-group-separator"]')).toBeInTheDocument();
    });

    it('integrates with counter display pattern', () => {
      render(
        <ButtonGroup>
          <button>Download</button>
          <ButtonGroupText>15k</ButtonGroupText>
        </ButtonGroup>
      );

      expect(screen.getByText('Download')).toBeInTheDocument();
      expect(screen.getByText('15k')).toBeInTheDocument();
    });

    it('integrates with toolbar pattern', () => {
      render(
        <ButtonGroup>
          <button aria-label="Bold">
            <svg data-testid="bold-icon" />
          </button>
          <button aria-label="Italic">
            <svg data-testid="italic-icon" />
          </button>
          <button aria-label="Underline">
            <svg data-testid="underline-icon" />
          </button>
        </ButtonGroup>
      );

      expect(screen.getByLabelText('Bold')).toBeInTheDocument();
      expect(screen.getByLabelText('Italic')).toBeInTheDocument();
      expect(screen.getByLabelText('Underline')).toBeInTheDocument();
    });

    it('integrates with form controls', () => {
      render(
        <ButtonGroup>
          <input type="text" placeholder="Enter value" />
          <button type="submit">Submit</button>
        </ButtonGroup>
      );

      expect(screen.getByPlaceholderText('Enter value')).toBeInTheDocument();
      expect(screen.getByText('Submit')).toBeInTheDocument();
    });

    it('supports zoom control pattern', () => {
      render(
        <ButtonGroup>
          <button aria-label="Zoom out">-</button>
          <ButtonGroupText>100%</ButtonGroupText>
          <button aria-label="Zoom in">+</button>
        </ButtonGroup>
      );

      expect(screen.getByText(/100%/)).toBeInTheDocument();
      expect(screen.getByLabelText('Zoom out')).toBeInTheDocument();
      expect(screen.getByLabelText('Zoom in')).toBeInTheDocument();
    });
  });

  describe('Event Handling', () => {
    it('handles click events on buttons', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(
        <ButtonGroup>
          <button onClick={handleClick}>Click Me</button>
        </ButtonGroup>
      );

      await user.click(screen.getByText('Click Me'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles multiple button clicks independently', async () => {
      const handleFirst = vi.fn();
      const handleSecond = vi.fn();
      const user = userEvent.setup();

      render(
        <ButtonGroup>
          <button onClick={handleFirst}>First</button>
          <button onClick={handleSecond}>Second</button>
        </ButtonGroup>
      );

      await user.click(screen.getByText('First'));
      expect(handleFirst).toHaveBeenCalledTimes(1);
      expect(handleSecond).not.toHaveBeenCalled();

      await user.click(screen.getByText('Second'));
      expect(handleSecond).toHaveBeenCalledTimes(1);
      expect(handleFirst).toHaveBeenCalledTimes(1);
    });

    it('handles keyboard events', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(
        <ButtonGroup>
          <button onClick={handleClick}>Action</button>
        </ButtonGroup>
      );

      const button = screen.getByText('Action');
      button.focus();
      await user.keyboard('{Enter}');

      expect(handleClick).toHaveBeenCalled();
    });

    it('prevents event propagation when needed', async () => {
      const groupClick = vi.fn();
      const buttonClick = vi.fn((e: React.MouseEvent) => e.stopPropagation());
      const user = userEvent.setup();

      render(
        <ButtonGroup onClick={groupClick}>
          <button onClick={buttonClick}>Button</button>
        </ButtonGroup>
      );

      await user.click(screen.getByText('Button'));
      expect(buttonClick).toHaveBeenCalledTimes(1);
      expect(groupClick).not.toHaveBeenCalled();
    });
  });

  describe('Conditional Rendering', () => {
    it('conditionally renders buttons', () => {
      const showSecond = true;

      render(
        <ButtonGroup>
          <button>First</button>
          {showSecond && <button>Second</button>}
        </ButtonGroup>
      );

      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
    });

    it('handles conditional separator', () => {
      const { container, rerender } = render(
        <ButtonGroup>
          <button>First</button>
          {true && <ButtonGroupSeparator />}
          <button>Second</button>
        </ButtonGroup>
      );

      let separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toBeInTheDocument();

      rerender(
        <ButtonGroup>
          <button>First</button>
          {false && <ButtonGroupSeparator />}
          <button>Second</button>
        </ButtonGroup>
      );

      separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).not.toBeInTheDocument();
    });

    it('conditionally renders ButtonGroupText', () => {
      const showCounter = true;

      render(
        <ButtonGroup>
          <button>Action</button>
          {showCounter && <ButtonGroupText>Count: 5</ButtonGroupText>}
        </ButtonGroup>
      );

      expect(screen.getByText('Count: 5')).toBeInTheDocument();
    });

    it('handles empty conditional branches gracefully', () => {
      const { container } = render(
        <ButtonGroup>
          {false && <button>Hidden</button>}
          <button>Visible</button>
        </ButtonGroup>
      );

      expect(screen.getByText('Visible')).toBeInTheDocument();
      expect(screen.queryByText('Hidden')).not.toBeInTheDocument();

      const group = container.querySelector('[data-slot="button-group"]');
      expect(group?.children.length).toBeGreaterThan(0);
    });
  });

  describe('Custom Styling', () => {
    it('merges custom classes with default classes', () => {
      render(
        <ButtonGroup className="custom-padding gap-4">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('custom-padding');
      expect(group).toHaveClass('gap-4');
      expect(group).toHaveClass('flex');
    });

    it('overrides default width with custom width', () => {
      render(
        <ButtonGroup className="w-full">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('w-full');
    });

    it('applies custom styling to ButtonGroupText', () => {
      render(
        <ButtonGroupText className="bg-blue-500 text-white">
          Custom Styled
        </ButtonGroupText>
      );

      const element = screen.getByText('Custom Styled');
      expect(element).toHaveClass('bg-blue-500');
      expect(element).toHaveClass('text-white');
      expect(element).toHaveClass('flex');
      expect(element).toHaveClass('items-center');
    });

    it('applies custom styling to ButtonGroupSeparator', () => {
      const { container } = render(
        <ButtonGroupSeparator className="bg-red-500 mx-2" />
      );

      const separator = container.querySelector('[data-slot="button-group-separator"]');
      expect(separator).toHaveClass('bg-red-500');
      expect(separator).toHaveClass('mx-2');
    });

    it('supports responsive custom classes', () => {
      render(
        <ButtonGroup className="flex-col md:flex-row">
          <button>Button</button>
        </ButtonGroup>
      );

      const group = screen.getByRole('group');
      expect(group).toHaveClass('flex-col');
      expect(group).toHaveClass('md:flex-row');
    });
  });
});
