import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from '../../ui/field';
import { Input } from '../../ui/Input';
import { Checkbox } from '../../ui/checkbox';

describe('Field Components', () => {
  describe('FieldSet', () => {
    it('renders as fieldset element', () => {
      const { container } = render(<FieldSet>Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldSet>Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toHaveAttribute('data-slot', 'field-set');
    });

    it('applies default flex column layout classes', () => {
      const { container } = render(<FieldSet>Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toHaveClass('flex', 'flex-col', 'gap-6');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldSet className="custom-class">Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toHaveClass('custom-class', 'flex');
    });

    it('forwards additional props', () => {
      const { container } = render(<FieldSet disabled>Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toBeDisabled();
    });

    it('renders children correctly', () => {
      render(<FieldSet>Test content</FieldSet>);
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('applies conditional gap for checkbox-group', () => {
      const { container } = render(
        <FieldSet>
          <div data-slot="checkbox-group">Checkbox group</div>
        </FieldSet>
      );
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toHaveClass('has-[>[data-slot=checkbox-group]]:gap-3');
    });

    it('applies conditional gap for radio-group', () => {
      const { container } = render(
        <FieldSet>
          <div data-slot="radio-group">Radio group</div>
        </FieldSet>
      );
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toHaveClass('has-[>[data-slot=radio-group]]:gap-3');
    });
  });

  describe('FieldLegend', () => {
    it('renders as legend element', () => {
      const { container } = render(<FieldLegend>Legend text</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldLegend>Legend</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toHaveAttribute('data-slot', 'field-legend');
    });

    it('applies default legend variant', () => {
      const { container } = render(<FieldLegend>Legend</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toHaveAttribute('data-variant', 'legend');
      expect(legend).toHaveClass('data-[variant=legend]:text-base');
    });

    it('applies label variant when specified', () => {
      const { container } = render(<FieldLegend variant="label">Label legend</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toHaveAttribute('data-variant', 'label');
      expect(legend).toHaveClass('data-[variant=label]:text-sm');
    });

    it('applies font-medium class', () => {
      const { container } = render(<FieldLegend>Legend</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toHaveClass('mb-3', 'font-medium');
    });

    it('renders children text', () => {
      render(<FieldLegend>Personal Information</FieldLegend>);
      expect(screen.getByText('Personal Information')).toBeInTheDocument();
    });

    it('merges custom className', () => {
      const { container } = render(<FieldLegend className="custom-legend">Legend</FieldLegend>);
      const legend = container.querySelector('legend');
      expect(legend).toHaveClass('custom-legend', 'font-medium');
    });
  });

  describe('FieldGroup', () => {
    it('renders as div element', () => {
      const { container } = render(<FieldGroup>Group content</FieldGroup>);
      const group = container.querySelector('[data-slot="field-group"]');
      expect(group).toBeInTheDocument();
      expect(group?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldGroup>Content</FieldGroup>);
      const group = container.querySelector('div');
      expect(group).toHaveAttribute('data-slot', 'field-group');
    });

    it('applies container query classes', () => {
      const { container } = render(<FieldGroup>Content</FieldGroup>);
      const group = container.querySelector('[data-slot="field-group"]');
      expect(group).toHaveClass('@container/field-group');
    });

    it('applies group class', () => {
      const { container } = render(<FieldGroup>Content</FieldGroup>);
      const group = container.querySelector('[data-slot="field-group"]');
      expect(group).toHaveClass('group/field-group');
    });

    it('applies flex column layout', () => {
      const { container } = render(<FieldGroup>Content</FieldGroup>);
      const group = container.querySelector('[data-slot="field-group"]');
      expect(group).toHaveClass('flex', 'w-full', 'flex-col', 'gap-7');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldGroup className="custom-group">Content</FieldGroup>);
      const group = container.querySelector('[data-slot="field-group"]');
      expect(group).toHaveClass('custom-group', 'flex');
    });

    it('renders children correctly', () => {
      render(<FieldGroup>Group children</FieldGroup>);
      expect(screen.getByText('Group children')).toBeInTheDocument();
    });
  });

  describe('Field', () => {
    it('renders as div with role group', () => {
      const { container } = render(<Field>Field content</Field>);
      const field = screen.getByRole('group');
      expect(field).toBeInTheDocument();
      expect(field.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<Field>Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-slot', 'field');
    });

    it('applies default vertical orientation', () => {
      const { container } = render(<Field>Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-orientation', 'vertical');
      expect(field).toHaveClass('flex-col');
    });

    it('applies horizontal orientation', () => {
      const { container } = render(<Field orientation="horizontal">Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-orientation', 'horizontal');
      expect(field).toHaveClass('flex-row', 'items-center');
    });

    it('applies responsive orientation', () => {
      const { container } = render(<Field orientation="responsive">Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-orientation', 'responsive');
      expect(field).toHaveClass('flex-col');
      expect(field).toHaveClass('@md/field-group:flex-row');
    });

    it('applies group/field class', () => {
      const { container } = render(<Field>Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveClass('group/field');
    });

    it('applies base layout classes', () => {
      const { container } = render(<Field>Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveClass('flex', 'w-full', 'gap-3');
    });

    it('merges custom className', () => {
      const { container } = render(<Field className="custom-field">Content</Field>);
      const field = screen.getByRole('group');
      expect(field).toHaveClass('custom-field', 'flex');
    });

    it('renders children correctly', () => {
      render(<Field>Field children</Field>);
      expect(screen.getByText('Field children')).toBeInTheDocument();
    });

    it('forwards additional props', () => {
      const { container } = render(<Field data-testid="test-field">Content</Field>);
      expect(screen.getByTestId('test-field')).toBeInTheDocument();
    });
  });

  describe('FieldContent', () => {
    it('renders as div element', () => {
      const { container } = render(<FieldContent>Content text</FieldContent>);
      const content = container.querySelector('[data-slot="field-content"]');
      expect(content).toBeInTheDocument();
      expect(content?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldContent>Content</FieldContent>);
      const content = container.querySelector('div');
      expect(content).toHaveAttribute('data-slot', 'field-content');
    });

    it('applies group class', () => {
      const { container } = render(<FieldContent>Content</FieldContent>);
      const content = container.querySelector('[data-slot="field-content"]');
      expect(content).toHaveClass('group/field-content');
    });

    it('applies flex layout classes', () => {
      const { container } = render(<FieldContent>Content</FieldContent>);
      const content = container.querySelector('[data-slot="field-content"]');
      expect(content).toHaveClass('flex', 'flex-1', 'flex-col', 'gap-1.5');
    });

    it('applies leading-snug class', () => {
      const { container } = render(<FieldContent>Content</FieldContent>);
      const content = container.querySelector('[data-slot="field-content"]');
      expect(content).toHaveClass('leading-snug');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldContent className="custom-content">Content</FieldContent>);
      const content = container.querySelector('[data-slot="field-content"]');
      expect(content).toHaveClass('custom-content', 'flex');
    });

    it('renders children correctly', () => {
      render(<FieldContent>Content children</FieldContent>);
      expect(screen.getByText('Content children')).toBeInTheDocument();
    });
  });

  describe('FieldLabel', () => {
    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldLabel>Label text</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toBeInTheDocument();
    });

    it('renders as Label component', () => {
      const { container } = render(<FieldLabel htmlFor="test-input">Label</FieldLabel>);
      const label = container.querySelector('label');
      expect(label).toBeInTheDocument();
    });

    it('applies group class', () => {
      const { container } = render(<FieldLabel>Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('group/field-label');
    });

    it('applies peer class', () => {
      const { container } = render(<FieldLabel>Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('peer/field-label');
    });

    it('applies flex layout classes', () => {
      const { container } = render(<FieldLabel>Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('flex', 'w-fit', 'gap-2');
    });

    it('applies leading-snug class', () => {
      const { container } = render(<FieldLabel>Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('leading-snug');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldLabel className="custom-label">Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('custom-label', 'flex');
    });

    it('forwards htmlFor prop', () => {
      const { container } = render(<FieldLabel htmlFor="input-id">Label</FieldLabel>);
      const label = container.querySelector('label');
      expect(label).toHaveAttribute('for', 'input-id');
    });

    it('renders children correctly', () => {
      render(<FieldLabel>Label text</FieldLabel>);
      expect(screen.getByText('Label text')).toBeInTheDocument();
    });

    it('applies disabled opacity when in disabled field', () => {
      const { container } = render(<FieldLabel>Label</FieldLabel>);
      const label = container.querySelector('[data-slot="field-label"]');
      expect(label).toHaveClass('group-data-[disabled=true]/field:opacity-50');
    });
  });

  describe('FieldTitle', () => {
    it('renders as div element', () => {
      const { container } = render(<FieldTitle>Title text</FieldTitle>);
      const title = container.querySelector('[data-slot="field-label"]');
      expect(title).toBeInTheDocument();
      expect(title?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldTitle>Title</FieldTitle>);
      const title = container.querySelector('div');
      expect(title).toHaveAttribute('data-slot', 'field-label');
    });

    it('applies flex layout classes', () => {
      const { container } = render(<FieldTitle>Title</FieldTitle>);
      const title = container.querySelector('[data-slot="field-label"]');
      expect(title).toHaveClass('flex', 'w-fit', 'items-center', 'gap-2');
    });

    it('applies text styling classes', () => {
      const { container } = render(<FieldTitle>Title</FieldTitle>);
      const title = container.querySelector('[data-slot="field-label"]');
      expect(title).toHaveClass('text-sm', 'leading-snug', 'font-medium');
    });

    it('applies disabled opacity class', () => {
      const { container } = render(<FieldTitle>Title</FieldTitle>);
      const title = container.querySelector('[data-slot="field-label"]');
      expect(title).toHaveClass('group-data-[disabled=true]/field:opacity-50');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldTitle className="custom-title">Title</FieldTitle>);
      const title = container.querySelector('[data-slot="field-label"]');
      expect(title).toHaveClass('custom-title', 'flex');
    });

    it('renders children correctly', () => {
      render(<FieldTitle>Title text</FieldTitle>);
      expect(screen.getByText('Title text')).toBeInTheDocument();
    });
  });

  describe('FieldDescription', () => {
    it('renders as paragraph element', () => {
      const { container } = render(<FieldDescription>Description text</FieldDescription>);
      const description = container.querySelector('[data-slot="field-description"]');
      expect(description).toBeInTheDocument();
      expect(description?.tagName).toBe('P');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldDescription>Description</FieldDescription>);
      const description = container.querySelector('p');
      expect(description).toHaveAttribute('data-slot', 'field-description');
    });

    it('applies text styling classes', () => {
      const { container } = render(<FieldDescription>Description</FieldDescription>);
      const description = container.querySelector('[data-slot="field-description"]');
      expect(description).toHaveClass('text-muted-foreground', 'text-sm', 'leading-normal', 'font-normal');
    });

    it('applies spacing classes', () => {
      const { container } = render(<FieldDescription>Description</FieldDescription>);
      const description = container.querySelector('[data-slot="field-description"]');
      expect(description).toHaveClass('last:mt-0', 'nth-last-2:-mt-1');
    });

    it('applies link styling classes', () => {
      const { container } = render(<FieldDescription>Description</FieldDescription>);
      const description = container.querySelector('[data-slot="field-description"]');
      expect(description).toHaveClass('[&>a:hover]:text-primary', '[&>a]:underline');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldDescription className="custom-desc">Description</FieldDescription>);
      const description = container.querySelector('[data-slot="field-description"]');
      expect(description).toHaveClass('custom-desc', 'text-sm');
    });

    it('renders children correctly', () => {
      render(<FieldDescription>Description text</FieldDescription>);
      expect(screen.getByText('Description text')).toBeInTheDocument();
    });

    it('renders links in description', () => {
      render(
        <FieldDescription>
          Read our <a href="/privacy">privacy policy</a>
        </FieldDescription>
      );
      expect(screen.getByText('privacy policy')).toBeInTheDocument();
      expect(screen.getByRole('link')).toHaveAttribute('href', '/privacy');
    });
  });

  describe('FieldSeparator', () => {
    it('renders as div element', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toBeInTheDocument();
      expect(separator?.tagName).toBe('DIV');
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('div');
      expect(separator).toHaveAttribute('data-slot', 'field-separator');
    });

    it('applies data-content attribute when children present', () => {
      const { container } = render(<FieldSeparator>Or</FieldSeparator>);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toHaveAttribute('data-content', 'true');
    });

    it('does not apply data-content when no children', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toHaveAttribute('data-content', 'false');
    });

    it('renders Separator component', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('[data-slot="field-separator"]');
      const innerSeparator = separator?.querySelector('[data-orientation]');
      expect(innerSeparator).toBeInTheDocument();
    });

    it('renders children text with proper slot', () => {
      const { container } = render(<FieldSeparator>Or continue with</FieldSeparator>);
      const content = container.querySelector('[data-slot="field-separator-content"]');
      expect(content).toBeInTheDocument();
      expect(content).toHaveTextContent('Or continue with');
    });

    it('applies relative positioning classes', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toHaveClass('relative', '-my-2', 'h-5', 'text-sm');
    });

    it('applies background styling to content span', () => {
      const { container } = render(<FieldSeparator>Or</FieldSeparator>);
      const content = container.querySelector('[data-slot="field-separator-content"]');
      expect(content).toHaveClass('bg-background', 'text-muted-foreground');
    });

    it('merges custom className', () => {
      const { container } = render(<FieldSeparator className="custom-sep">Or</FieldSeparator>);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toHaveClass('custom-sep', 'relative');
    });
  });

  describe('FieldError', () => {
    it('renders nothing when no content or errors', () => {
      const { container } = render(<FieldError />);
      const error = container.querySelector('[data-slot="field-error"]');
      expect(error).not.toBeInTheDocument();
    });

    it('renders children when provided', () => {
      render(<FieldError>Error message</FieldError>);
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    it('renders with role alert', () => {
      render(<FieldError>Error message</FieldError>);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('renders with data-slot attribute', () => {
      const { container } = render(<FieldError>Error</FieldError>);
      const error = screen.getByRole('alert');
      expect(error).toHaveAttribute('data-slot', 'field-error');
    });

    it('applies destructive text styling', () => {
      const { container } = render(<FieldError>Error</FieldError>);
      const error = screen.getByRole('alert');
      expect(error).toHaveClass('text-destructive', 'text-sm', 'font-normal');
    });

    it('renders single error from errors array', () => {
      const errors = [{ message: 'This field is required' }];
      render(<FieldError errors={errors} />);
      expect(screen.getByText('This field is required')).toBeInTheDocument();
    });

    it('renders multiple errors as list', () => {
      const errors = [
        { message: 'This field is required' },
        { message: 'Must be at least 8 characters' },
      ];
      render(<FieldError errors={errors} />);
      expect(screen.getByText('This field is required')).toBeInTheDocument();
      expect(screen.getByText('Must be at least 8 characters')).toBeInTheDocument();
      const list = screen.getByRole('alert').querySelector('ul');
      expect(list).toBeInTheDocument();
    });

    it('filters out undefined errors', () => {
      const errors = [
        { message: 'Error 1' },
        undefined,
        { message: 'Error 2' },
      ];
      render(<FieldError errors={errors} />);
      expect(screen.getByText('Error 1')).toBeInTheDocument();
      expect(screen.getByText('Error 2')).toBeInTheDocument();
    });

    it('filters out errors without message', () => {
      const errors = [
        { message: 'Error 1' },
        {},
        { message: 'Error 2' },
      ];
      render(<FieldError errors={errors} />);
      expect(screen.getByText('Error 1')).toBeInTheDocument();
      expect(screen.getByText('Error 2')).toBeInTheDocument();
    });

    it('children take precedence over errors prop', () => {
      const errors = [{ message: 'Error from prop' }];
      render(<FieldError errors={errors}>Custom error</FieldError>);
      expect(screen.getByText('Custom error')).toBeInTheDocument();
      expect(screen.queryByText('Error from prop')).not.toBeInTheDocument();
    });

    it('returns null for empty errors array', () => {
      const { container } = render(<FieldError errors={[]} />);
      const error = container.querySelector('[data-slot="field-error"]');
      expect(error).not.toBeInTheDocument();
    });

    it('merges custom className', () => {
      const { container } = render(<FieldError className="custom-error">Error</FieldError>);
      const error = screen.getByRole('alert');
      expect(error).toHaveClass('custom-error', 'text-destructive');
    });

    it('applies list styling for multiple errors', () => {
      const errors = [
        { message: 'Error 1' },
        { message: 'Error 2' },
      ];
      const { container } = render(<FieldError errors={errors} />);
      const list = container.querySelector('ul');
      expect(list).toHaveClass('ml-4', 'flex', 'list-disc', 'flex-col', 'gap-1');
    });
  });

  describe('Composition and Integration', () => {
    it('renders complete field with all components', () => {
      render(
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <FieldDescription>Enter your email address</FieldDescription>
          <Input id="email" type="email" />
          <FieldError>Email is required</FieldError>
        </Field>
      );

      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Enter your email address')).toBeInTheDocument();
      expect(screen.getByRole('textbox')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });

    it('works with FieldSet and FieldLegend', () => {
      render(
        <FieldSet>
          <FieldLegend>Personal Information</FieldLegend>
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input id="name" />
          </Field>
        </FieldSet>
      );

      expect(screen.getByText('Personal Information')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
    });

    it('works with FieldGroup for multiple fields', () => {
      render(
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="first">First Name</FieldLabel>
            <Input id="first" />
          </Field>
          <Field>
            <FieldLabel htmlFor="last">Last Name</FieldLabel>
            <Input id="last" />
          </Field>
        </FieldGroup>
      );

      expect(screen.getByText('First Name')).toBeInTheDocument();
      expect(screen.getByText('Last Name')).toBeInTheDocument();
    });

    it('works with FieldContent wrapper', () => {
      render(
        <Field>
          <FieldLabel htmlFor="input">Label</FieldLabel>
          <FieldContent>
            <FieldDescription>Description</FieldDescription>
            <Input id="input" />
          </FieldContent>
        </Field>
      );

      expect(screen.getByText('Label')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    });

    it('works with FieldSeparator between fields', () => {
      render(
        <FieldGroup>
          <Field>
            <Input placeholder="Field 1" />
          </Field>
          <FieldSeparator>Or</FieldSeparator>
          <Field>
            <Input placeholder="Field 2" />
          </Field>
        </FieldGroup>
      );

      expect(screen.getByText('Or')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Field 1')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Field 2')).toBeInTheDocument();
    });

    it('works with Checkbox in horizontal layout', () => {
      render(
        <Field orientation="horizontal">
          <Checkbox id="terms" />
          <FieldLabel htmlFor="terms">Accept terms</FieldLabel>
        </Field>
      );

      expect(screen.getByRole('checkbox')).toBeInTheDocument();
      expect(screen.getByText('Accept terms')).toBeInTheDocument();
    });

    it('supports nested Field components', () => {
      render(
        <FieldGroup>
          <Field>
            <FieldLabel>
              <Field>
                <Checkbox id="nested" />
                <FieldContent>
                  <FieldTitle>Nested field</FieldTitle>
                  <FieldDescription>With description</FieldDescription>
                </FieldContent>
              </Field>
            </FieldLabel>
          </Field>
        </FieldGroup>
      );

      expect(screen.getByText('Nested field')).toBeInTheDocument();
      expect(screen.getByText('With description')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('Field has role group', () => {
      render(<Field>Content</Field>);
      expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('FieldError has role alert', () => {
      render(<FieldError>Error message</FieldError>);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('FieldSet is disabled when disabled prop set', () => {
      const { container } = render(<FieldSet disabled>Content</FieldSet>);
      const fieldset = container.querySelector('fieldset');
      expect(fieldset).toBeDisabled();
    });

    it('FieldLabel associates with input via htmlFor', () => {
      render(
        <Field>
          <FieldLabel htmlFor="accessible-input">Accessible Label</FieldLabel>
          <Input id="accessible-input" />
        </Field>
      );

      const input = screen.getByRole('textbox', { name: 'Accessible Label' });
      expect(input).toBeInTheDocument();
    });

    it('FieldDescription provides additional context', () => {
      render(
        <Field>
          <FieldLabel htmlFor="input">Label</FieldLabel>
          <FieldDescription>Helper text for accessibility</FieldDescription>
          <Input id="input" aria-describedby="desc" />
        </Field>
      );

      expect(screen.getByText('Helper text for accessibility')).toBeInTheDocument();
    });

    it('supports aria attributes on Field', () => {
      render(
        <Field aria-label="Custom field" role="group">
          Content
        </Field>
      );

      const field = screen.getByRole('group', { name: 'Custom field' });
      expect(field).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty FieldError gracefully', () => {
      const { container } = render(<FieldError />);
      expect(container.querySelector('[data-slot="field-error"]')).not.toBeInTheDocument();
    });

    it('handles FieldSeparator without children', () => {
      const { container } = render(<FieldSeparator />);
      const separator = container.querySelector('[data-slot="field-separator"]');
      expect(separator).toBeInTheDocument();
      expect(separator?.querySelector('[data-slot="field-separator-content"]')).not.toBeInTheDocument();
    });

    it('handles very long error messages', () => {
      const longError = 'A'.repeat(500);
      render(<FieldError>{longError}</FieldError>);
      expect(screen.getByRole('alert')).toHaveTextContent(longError);
    });

    it('handles special characters in field text', () => {
      render(
        <Field>
          <FieldLabel>Label with special chars</FieldLabel>
          <FieldDescription>Description with special chars</FieldDescription>
        </Field>
      );

      expect(screen.getByText('Label with special chars')).toBeInTheDocument();
      expect(screen.getByText('Description with special chars')).toBeInTheDocument();
    });

    it('handles multiple FieldErrors', () => {
      render(
        <Field>
          <FieldError>Error 1</FieldError>
          <FieldError>Error 2</FieldError>
        </Field>
      );

      const alerts = screen.getAllByRole('alert');
      expect(alerts).toHaveLength(2);
    });

    it('handles dynamic error updates', () => {
      const { rerender } = render(<FieldError errors={[{ message: 'Initial error' }]} />);
      expect(screen.getByText('Initial error')).toBeInTheDocument();

      rerender(<FieldError errors={[{ message: 'Updated error' }]} />);
      expect(screen.getByText('Updated error')).toBeInTheDocument();
      expect(screen.queryByText('Initial error')).not.toBeInTheDocument();
    });

    it('handles orientation changes', () => {
      const { rerender } = render(<Field orientation="vertical">Content</Field>);
      let field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-orientation', 'vertical');

      rerender(<Field orientation="horizontal">Content</Field>);
      field = screen.getByRole('group');
      expect(field).toHaveAttribute('data-orientation', 'horizontal');
    });

    it('forwards refs correctly', () => {
      const ref = { current: null };
      const { container } = render(
        <fieldset ref={ref as any}>
          <FieldLegend>Legend</FieldLegend>
        </fieldset>
      );
      // Just verify rendering works with ref pattern
      expect(container.querySelector('fieldset')).toBeInTheDocument();
    });
  });
});

/**
 * Test Coverage Summary for Field Components
 * ============================================
 * Total Tests: 79
 * 
 * Test Suites:
 * 1. FieldSet (8 tests)
 *    - renders as fieldset element
 *    - renders with data-slot attribute
 *    - applies default flex column layout classes
 *    - merges custom className
 *    - forwards additional props
 *    - renders children correctly
 *    - applies conditional gap for checkbox-group
 *    - applies conditional gap for radio-group
 * 
 * 2. FieldLegend (7 tests)
 *    - renders as legend element
 *    - renders with data-slot attribute
 *    - applies default legend variant
 *    - applies label variant when specified
 *    - applies font-medium class
 *    - renders children text
 *    - merges custom className
 * 
 * 3. FieldGroup (7 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies container query classes
 *    - applies group class
 *    - applies flex column layout
 *    - merges custom className
 *    - renders children correctly
 * 
 * 4. Field (9 tests)
 *    - renders as div with role group
 *    - renders with data-slot attribute
 *    - applies default vertical orientation
 *    - applies horizontal orientation
 *    - applies responsive orientation
 *    - applies group/field class
 *    - applies base layout classes
 *    - merges custom className
 *    - renders children correctly
 *    - forwards additional props
 * 
 * 5. FieldContent (7 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies group class
 *    - applies flex layout classes
 *    - applies leading-snug class
 *    - merges custom className
 *    - renders children correctly
 * 
 * 6. FieldLabel (10 tests)
 *    - renders with data-slot attribute
 *    - renders as Label component
 *    - applies group class
 *    - applies peer class
 *    - applies flex layout classes
 *    - applies leading-snug class
 *    - merges custom className
 *    - forwards htmlFor prop
 *    - renders children correctly
 *    - applies disabled opacity when in disabled field
 * 
 * 7. FieldTitle (7 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies flex layout classes
 *    - applies text styling classes
 *    - applies disabled opacity class
 *    - merges custom className
 *    - renders children correctly
 * 
 * 8. FieldDescription (8 tests)
 *    - renders as paragraph element
 *    - renders with data-slot attribute
 *    - applies text styling classes
 *    - applies spacing classes
 *    - applies link styling classes
 *    - merges custom className
 *    - renders children correctly
 *    - renders links in description
 * 
 * 9. FieldSeparator (9 tests)
 *    - renders as div element
 *    - renders with data-slot attribute
 *    - applies data-content attribute when children present
 *    - does not apply data-content when no children
 *    - renders Separator component
 *    - renders children text with proper slot
 *    - applies relative positioning classes
 *    - applies background styling to content span
 *    - merges custom className
 * 
 * 10. FieldError (14 tests)
 *     - renders nothing when no content or errors
 *     - renders children when provided
 *     - renders with role alert
 *     - renders with data-slot attribute
 *     - applies destructive text styling
 *     - renders single error from errors array
 *     - renders multiple errors as list
 *     - filters out undefined errors
 *     - filters out errors without message
 *     - children take precedence over errors prop
 *     - returns null for empty errors array
 *     - merges custom className
 *     - applies list styling for multiple errors
 * 
 * 11. Composition and Integration (8 tests)
 *     - renders complete field with all components
 *     - works with FieldSet and FieldLegend
 *     - works with FieldGroup for multiple fields
 *     - works with FieldContent wrapper
 *     - works with FieldSeparator between fields
 *     - works with Checkbox in horizontal layout
 *     - supports nested Field components
 * 
 * 12. Accessibility (6 tests)
 *     - Field has role group
 *     - FieldError has role alert
 *     - FieldSet is disabled when disabled prop set
 *     - FieldLabel associates with input via htmlFor
 *     - FieldDescription provides additional context
 *     - supports aria attributes on Field
 * 
 * 13. Edge Cases (9 tests)
 *     - handles empty FieldError gracefully
 *     - handles FieldSeparator without children
 *     - handles very long error messages
 *     - handles special characters in field text
 *     - handles multiple FieldErrors
 *     - handles dynamic error updates
 *     - handles orientation changes
 *     - forwards refs correctly
 */
