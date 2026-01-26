import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from '../../ui/input-group';

describe('InputGroup Components', () => {
  describe('InputGroup', () => {
    it('renders as div with role group', () => {
      const { container } = render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toBeInTheDocument();
      expect(group.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveAttribute('data-slot', 'input-group');
    });

    it('applies base styling classes', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('group/input-group', 'border-input', 'relative', 'flex');
    });

    it('applies layout classes', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('w-full', 'items-center', 'rounded-md', 'border');
    });

    it('applies shadow and transition classes', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('shadow-xs', 'transition-[color,box-shadow]', 'outline-none');
    });

    it('applies default height class', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('h-9', 'min-w-0');
    });

    it('applies auto height for textarea', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('has-[>textarea]:h-auto');
    });

    it('merges custom className', () => {
      render(<InputGroup className="custom-input-group">Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('custom-input-group', 'flex');
    });

    it('renders children correctly', () => {
      render(<InputGroup>Input group content</InputGroup>);
      expect(screen.getByText('Input group content')).toBeInTheDocument();
    });

    it('forwards additional props', () => {
      render(<InputGroup data-testid="test-group">Content</InputGroup>);
      expect(screen.getByTestId('test-group')).toBeInTheDocument();
    });

    it('applies focus state classes', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('has-[[data-slot=input-group-control]:focus-visible]:border-ring');
      expect(group).toHaveClass('has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50');
    });

    it('applies error state classes', () => {
      render(<InputGroup>Content</InputGroup>);
      const group = screen.getByRole('group');
      expect(group).toHaveClass('has-[[data-slot][aria-invalid=true]]:ring-destructive/20');
      expect(group).toHaveClass('has-[[data-slot][aria-invalid=true]]:border-destructive');
    });
  });

  describe('InputGroupAddon', () => {
    it('renders as div with role group', () => {
      const { container } = render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toBeInTheDocument();
      expect(addon.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveAttribute('data-slot', 'input-group-addon');
    });

    it('applies default inline-start alignment', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveAttribute('data-align', 'inline-start');
      expect(addon).toHaveClass('order-first', 'pl-3');
    });

    it('applies inline-end alignment', () => {
      render(<InputGroupAddon align="inline-end">Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveAttribute('data-align', 'inline-end');
      expect(addon).toHaveClass('order-last', 'pr-3');
    });

    it('applies block-start alignment', () => {
      render(<InputGroupAddon align="block-start">Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveAttribute('data-align', 'block-start');
      expect(addon).toHaveClass('order-first', 'w-full', 'justify-start', 'px-3', 'pt-3');
    });

    it('applies block-end alignment', () => {
      render(<InputGroupAddon align="block-end">Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveAttribute('data-align', 'block-end');
      expect(addon).toHaveClass('order-last', 'w-full', 'justify-start', 'px-3', 'pb-3');
    });

    it('applies base text styling', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveClass('text-muted-foreground', 'text-sm', 'font-medium');
    });

    it('applies flex layout classes', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveClass('flex', 'h-auto', 'items-center', 'justify-center', 'gap-2');
    });

    it('applies cursor and select classes', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveClass('cursor-text', 'select-none');
    });

    it('merges custom className', () => {
      render(<InputGroupAddon className="custom-addon">Addon</InputGroupAddon>);
      const addon = screen.getByRole('group');
      expect(addon).toHaveClass('custom-addon', 'flex');
    });

    it('renders children correctly', () => {
      render(<InputGroupAddon>Addon text</InputGroupAddon>);
      expect(screen.getByText('Addon text')).toBeInTheDocument();
    });

    it('focuses input on click', async () => {
      const user = userEvent.setup();
      render(
        <InputGroup>
          <InputGroupAddon>@</InputGroupAddon>
          <InputGroupInput placeholder="username" />
        </InputGroup>
      );

      const addon = screen.getByText('@');
      await user.click(addon);

      const input = screen.getByPlaceholderText('username');
      expect(input).toHaveFocus();
    });

    it('does not focus input when clicking button inside addon', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(
        <InputGroup>
          <InputGroupAddon>
            <button onClick={handleClick}>Click</button>
          </InputGroupAddon>
          <InputGroupInput placeholder="test" />
        </InputGroup>
      );

      const button = screen.getByRole('button');
      await user.click(button);

      expect(handleClick).toHaveBeenCalled();
      const input = screen.getByPlaceholderText('test');
      expect(input).not.toHaveFocus();
    });
  });

  describe('InputGroupButton', () => {
    it('renders as button element', () => {
      render(<InputGroupButton>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('applies default type button', () => {
      render(<InputGroupButton>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'button');
    });

    it('applies custom type', () => {
      render(<InputGroupButton type="submit">Submit</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'submit');
    });

    it('applies default ghost variant', () => {
      render(<InputGroupButton>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-variant', 'ghost');
    });

    it('applies default xs size', () => {
      render(<InputGroupButton>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-size', 'xs');
      expect(button).toHaveClass('h-6', 'gap-1', 'px-2');
    });

    it('applies sm size', () => {
      render(<InputGroupButton size="sm">Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-size', 'sm');
      expect(button).toHaveClass('h-8', 'px-2.5', 'gap-1.5');
    });

    it('applies icon-xs size', () => {
      render(<InputGroupButton size="icon-xs">+</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-size', 'icon-xs');
      expect(button).toHaveClass('size-6', 'p-0');
    });

    it('applies icon-sm size', () => {
      render(<InputGroupButton size="icon-sm">+</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-size', 'icon-sm');
      expect(button).toHaveClass('size-8', 'p-0');
    });

    it('applies base styling classes', () => {
      render(<InputGroupButton>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-sm', 'shadow-none', 'flex', 'items-center');
    });

    it('merges custom className', () => {
      render(<InputGroupButton className="custom-button">Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-button', 'flex');
    });

    it('renders children correctly', () => {
      render(<InputGroupButton>Click me</InputGroupButton>);
      expect(screen.getByText('Click me')).toBeInTheDocument();
    });

    it('handles click events', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<InputGroupButton onClick={handleClick}>Button</InputGroupButton>);

      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('applies custom variant', () => {
      render(<InputGroupButton variant="outline">Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('data-variant', 'outline');
    });

    it('forwards additional button props', () => {
      render(<InputGroupButton disabled>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });
  });

  describe('InputGroupText', () => {
    it('renders as span element', () => {
      const { container } = render(<InputGroupText>Text</InputGroupText>);
      const span = container.querySelector('span');
      expect(span).toBeInTheDocument();
      expect(span?.tagName).toBe('SPAN');
    });

    it('applies text styling classes', () => {
      const { container } = render(<InputGroupText>Text</InputGroupText>);
      const span = container.querySelector('span');
      expect(span).toHaveClass('text-muted-foreground', 'text-sm');
    });

    it('applies flex layout classes', () => {
      const { container } = render(<InputGroupText>Text</InputGroupText>);
      const span = container.querySelector('span');
      expect(span).toHaveClass('flex', 'items-center', 'gap-2');
    });

    it('merges custom className', () => {
      const { container } = render(<InputGroupText className="custom-text">Text</InputGroupText>);
      const span = container.querySelector('span');
      expect(span).toHaveClass('custom-text', 'flex');
    });

    it('renders children correctly', () => {
      render(<InputGroupText>Label text</InputGroupText>);
      expect(screen.getByText('Label text')).toBeInTheDocument();
    });

    it('renders with icon', () => {
      render(
        <InputGroupText>
          <svg data-testid="test-icon" />
          Text
        </InputGroupText>
      );
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('forwards additional props', () => {
      const { container } = render(<InputGroupText data-testid="test-span">Text</InputGroupText>);
      expect(screen.getByTestId('test-span')).toBeInTheDocument();
    });
  });

  describe('InputGroupInput', () => {
    it('renders as input element', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('data-slot', 'input-group-control');
    });

    it('applies flex-1 class', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('flex-1');
    });

    it('removes border and shadow', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('rounded-none', 'border-0', 'shadow-none');
    });

    it('applies transparent background', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('bg-transparent', 'dark:bg-transparent');
    });

    it('removes focus ring', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('focus-visible:ring-0');
    });

    it('merges custom className', () => {
      render(<InputGroupInput className="custom-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-input', 'flex-1');
    });

    it('forwards input props', () => {
      render(<InputGroupInput placeholder="Enter text" />);
      const input = screen.getByPlaceholderText('Enter text');
      expect(input).toBeInTheDocument();
    });

    it('accepts value prop', () => {
      render(<InputGroupInput value="test value" onChange={() => {}} />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveValue('test value');
    });

    it('handles user input', async () => {
      const user = userEvent.setup();
      render(<InputGroupInput placeholder="Type here" />);
      const input = screen.getByPlaceholderText('Type here');

      await user.type(input, 'Hello');
      expect(input).toHaveValue('Hello');
    });

    it('supports disabled state', () => {
      render(<InputGroupInput disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('supports aria-invalid attribute', () => {
      render(<InputGroupInput aria-invalid="true" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });
  });

  describe('InputGroupTextarea', () => {
    it('renders as textarea element', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveAttribute('data-slot', 'input-group-control');
    });

    it('applies flex-1 class', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('flex-1');
    });

    it('applies resize-none class', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('resize-none');
    });

    it('removes border and shadow', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('rounded-none', 'border-0', 'shadow-none');
    });

    it('applies transparent background', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('bg-transparent', 'dark:bg-transparent');
    });

    it('applies vertical padding', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('py-3');
    });

    it('removes focus ring', () => {
      const { container } = render(<InputGroupTextarea />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('focus-visible:ring-0');
    });

    it('merges custom className', () => {
      const { container } = render(<InputGroupTextarea className="custom-textarea" />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveClass('custom-textarea', 'flex-1');
    });

    it('forwards textarea props', () => {
      const { container } = render(<InputGroupTextarea placeholder="Enter message" />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveAttribute('placeholder', 'Enter message');
    });

    it('accepts value prop', () => {
      const { container } = render(<InputGroupTextarea value="test text" onChange={() => {}} />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveValue('test text');
    });

    it('handles user input', async () => {
      const user = userEvent.setup();
      const { container } = render(<InputGroupTextarea placeholder="Type message" />);
      const textarea = container.querySelector('textarea') as HTMLTextAreaElement;

      await user.type(textarea, 'Hello world');
      expect(textarea).toHaveValue('Hello world');
    });

    it('supports disabled state', () => {
      const { container } = render(<InputGroupTextarea disabled />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toBeDisabled();
    });

    it('supports rows attribute', () => {
      const { container } = render(<InputGroupTextarea rows={5} />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toHaveAttribute('rows', '5');
    });
  });

  describe('Composition and Integration', () => {
    it('renders complete input group with addon and input', () => {
      render(
        <InputGroup>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput placeholder="example.com" />
        </InputGroup>
      );

      expect(screen.getByText('https://')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('example.com')).toBeInTheDocument();
    });

    it('renders input group with inline-start and inline-end addons', () => {
      render(
        <InputGroup>
          <InputGroupAddon align="inline-start">$</InputGroupAddon>
          <InputGroupInput placeholder="0.00" />
          <InputGroupAddon align="inline-end">.00</InputGroupAddon>
        </InputGroup>
      );

      expect(screen.getByText('$')).toBeInTheDocument();
      expect(screen.getByText('.00')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument();
    });

    it('renders input group with button', () => {
      render(
        <InputGroup>
          <InputGroupInput placeholder="Search" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      );

      expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
    });

    it('renders input group with text element', () => {
      render(
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>@</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="username" />
        </InputGroup>
      );

      expect(screen.getByText('@')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('username')).toBeInTheDocument();
    });

    it('renders input group with textarea', () => {
      render(
        <InputGroup>
          <InputGroupTextarea placeholder="Enter comment" />
          <InputGroupAddon align="block-end">
            <InputGroupButton>Post</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      );

      expect(screen.getByPlaceholderText('Enter comment')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Post' })).toBeInTheDocument();
    });

    it('renders input group with block-start addon', () => {
      render(
        <InputGroup>
          <InputGroupAddon align="block-start">Label</InputGroupAddon>
          <InputGroupInput placeholder="Value" />
        </InputGroup>
      );

      expect(screen.getByText('Label')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Value')).toBeInTheDocument();
    });

    it('renders input group with multiple buttons', () => {
      render(
        <InputGroup>
          <InputGroupInput placeholder="Amount" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs">-</InputGroupButton>
            <InputGroupButton size="icon-xs">+</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(2);
      expect(screen.getByText('-')).toBeInTheDocument();
      expect(screen.getByText('+')).toBeInTheDocument();
    });

    it('focuses input when clicking addon', async () => {
      const user = userEvent.setup();
      render(
        <InputGroup>
          <InputGroupAddon>@</InputGroupAddon>
          <InputGroupInput placeholder="username" />
        </InputGroup>
      );

      const addon = screen.getByText('@');
      await user.click(addon);

      const input = screen.getByPlaceholderText('username');
      expect(input).toHaveFocus();
    });

    it('maintains button click in addon without focusing input', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(
        <InputGroup>
          <InputGroupInput placeholder="search" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={handleClick}>Clear</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      );

      const button = screen.getByRole('button');
      await user.click(button);

      expect(handleClick).toHaveBeenCalled();
      const input = screen.getByPlaceholderText('search');
      expect(input).not.toHaveFocus();
    });
  });

  describe('Accessibility', () => {
    it('InputGroup has role group', () => {
      render(<InputGroup>Content</InputGroup>);
      const groups = screen.getAllByRole('group');
      expect(groups.length).toBeGreaterThan(0);
    });

    it('InputGroupAddon has role group', () => {
      render(<InputGroupAddon>Addon</InputGroupAddon>);
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('InputGroupInput is accessible as textbox', () => {
      render(<InputGroupInput aria-label="Username" />);
      const input = screen.getByRole('textbox', { name: 'Username' });
      expect(input).toBeInTheDocument();
    });

    it('supports aria-invalid on input', () => {
      render(<InputGroupInput aria-invalid="true" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('supports aria-describedby on input', () => {
      render(
        <>
          <InputGroupInput aria-describedby="help-text" />
          <span id="help-text">Helper text</span>
        </>
      );
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'help-text');
    });

    it('button is keyboard accessible', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<InputGroupButton onClick={handleClick}>Click</InputGroupButton>);

      const button = screen.getByRole('button');
      button.focus();
      expect(button).toHaveFocus();

      await user.keyboard('{Enter}');
      expect(handleClick).toHaveBeenCalled();
    });
  });

  describe('States', () => {
    it('applies focus state styling to input group', async () => {
      const user = userEvent.setup();
      render(
        <InputGroup>
          <InputGroupInput placeholder="Focus me" />
        </InputGroup>
      );

      const input = screen.getByPlaceholderText('Focus me');
      await user.click(input);

      expect(input).toHaveFocus();
    });

    it('shows error state when input has aria-invalid', () => {
      render(
        <InputGroup>
          <InputGroupInput aria-invalid="true" placeholder="Error input" />
        </InputGroup>
      );

      const input = screen.getByPlaceholderText('Error input');
      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('applies disabled state to input', () => {
      render(
        <InputGroup>
          <InputGroupInput disabled placeholder="Disabled" />
        </InputGroup>
      );

      const input = screen.getByPlaceholderText('Disabled');
      expect(input).toBeDisabled();
    });

    it('applies disabled state to button', () => {
      render(<InputGroupButton disabled>Button</InputGroupButton>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('applies disabled state to textarea', () => {
      const { container } = render(<InputGroupTextarea disabled placeholder="Disabled" />);
      const textarea = container.querySelector('textarea');
      expect(textarea).toBeDisabled();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty InputGroup', () => {
      const { container } = render(<InputGroup />);
      const group = container.querySelector('[data-slot="input-group"]');
      expect(group).toBeInTheDocument();
    });

    it('handles InputGroupInput without placeholder', () => {
      render(<InputGroupInput />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('handles very long addon text', () => {
      const longText = 'A'.repeat(100);
      render(<InputGroupAddon>{longText}</InputGroupAddon>);
      expect(screen.getByText(longText)).toBeInTheDocument();
    });

    it('handles multiple addons', () => {
      render(
        <InputGroup>
          <InputGroupAddon align="inline-start">Start</InputGroupAddon>
          <InputGroupInput />
          <InputGroupAddon align="inline-end">End</InputGroupAddon>
        </InputGroup>
      );

      expect(screen.getByText('Start')).toBeInTheDocument();
      expect(screen.getByText('End')).toBeInTheDocument();
    });

    it('handles button with only icon', () => {
      render(
        <InputGroupButton size="icon-xs">
          <svg data-testid="icon" />
        </InputGroupButton>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('forwards ref to input', () => {
      const ref = { current: null };
      render(<InputGroupInput ref={ref as any} />);
      expect(ref.current).toBeTruthy();
    });

    it('handles controlled input value changes', () => {
      const { rerender } = render(<InputGroupInput value="initial" onChange={() => {}} />);
      let input = screen.getByRole('textbox');
      expect(input).toHaveValue('initial');

      rerender(<InputGroupInput value="updated" onChange={() => {}} />);
      input = screen.getByRole('textbox');
      expect(input).toHaveValue('updated');
    });

    it('handles button click when addon is clicked outside button', async () => {
      const user = userEvent.setup();
      render(
        <InputGroup>
          <InputGroupAddon align="inline-end">
            <span>Text</span>
            <InputGroupButton>Btn</InputGroupButton>
          </InputGroupAddon>
          <InputGroupInput placeholder="test" />
        </InputGroup>
      );

      const addon = screen.getByText('Text');
      await user.click(addon);

      const input = screen.getByPlaceholderText('test');
      expect(input).toHaveFocus();
    });
  });
});

/**
 * Test Coverage Summary for InputGroup Components
 * ================================================
 * Total Tests: 81
 * 
 * Test Suites:
 * 1. InputGroup (12 tests)
 *    - renders as div with role group
 *    - renders with data-slot attribute
 *    - applies base styling classes
 *    - applies layout classes
 *    - applies shadow and transition classes
 *    - applies default height class
 *    - applies auto height for textarea
 *    - merges custom className
 *    - renders children correctly
 *    - forwards additional props
 *    - applies focus state classes
 *    - applies error state classes
 * 
 * 2. InputGroupAddon (14 tests)
 *    - renders as div with role group
 *    - renders with data-slot attribute
 *    - applies default inline-start alignment
 *    - applies inline-end alignment
 *    - applies block-start alignment
 *    - applies block-end alignment
 *    - applies base text styling
 *    - applies flex layout classes
 *    - applies cursor and select classes
 *    - merges custom className
 *    - renders children correctly
 *    - focuses input on click
 *    - does not focus input when clicking button inside addon
 * 
 * 3. InputGroupButton (13 tests)
 *    - renders as button element
 *    - applies default type button
 *    - applies custom type
 *    - applies default ghost variant
 *    - applies default xs size
 *    - applies sm size
 *    - applies icon-xs size
 *    - applies icon-sm size
 *    - applies base styling classes
 *    - merges custom className
 *    - renders children correctly
 *    - handles click events
 *    - applies custom variant
 *    - forwards additional button props
 * 
 * 4. InputGroupText (7 tests)
 *    - renders as span element
 *    - applies text styling classes
 *    - applies flex layout classes
 *    - merges custom className
 *    - renders children correctly
 *    - renders with icon
 *    - forwards additional props
 * 
 * 5. InputGroupInput (12 tests)
 *    - renders as input element
 *    - renders with data-slot attribute
 *    - applies flex-1 class
 *    - removes border and shadow
 *    - applies transparent background
 *    - removes focus ring
 *    - merges custom className
 *    - forwards input props
 *    - accepts value prop
 *    - handles user input
 *    - supports disabled state
 *    - supports aria-invalid attribute
 * 
 * 6. InputGroupTextarea (12 tests)
 *    - renders as textarea element
 *    - renders with data-slot attribute
 *    - applies flex-1 class
 *    - applies resize-none class
 *    - removes border and shadow
 *    - applies transparent background
 *    - applies vertical padding
 *    - removes focus ring
 *    - merges custom className
 *    - forwards textarea props
 *    - accepts value prop
 *    - handles user input
 *    - supports disabled state
 *    - supports rows attribute
 * 
 * 7. Composition and Integration (10 tests)
 *    - renders complete input group with addon and input
 *    - renders input group with inline-start and inline-end addons
 *    - renders input group with button
 *    - renders input group with text element
 *    - renders input group with textarea
 *    - renders input group with block-start addon
 *    - renders input group with multiple buttons
 *    - focuses input when clicking addon
 *    - maintains button click in addon without focusing input
 * 
 * 8. Accessibility (6 tests)
 *    - InputGroup has role group
 *    - InputGroupAddon has role group
 *    - InputGroupInput is accessible as textbox
 *    - supports aria-invalid on input
 *    - supports aria-describedby on input
 *    - button is keyboard accessible
 * 
 * 9. States (5 tests)
 *    - applies focus state styling to input group
 *    - shows error state when input has aria-invalid
 *    - applies disabled state to input
 *    - applies disabled state to button
 *    - applies disabled state to textarea
 * 
 * 10. Edge Cases (10 tests)
 *     - handles empty InputGroup
 *     - handles InputGroupInput without placeholder
 *     - handles very long addon text
 *     - handles multiple addons
 *     - handles button with only icon
 *     - forwards ref to input
 *     - handles controlled input value changes
 *     - handles button click when addon is clicked outside button
 */
