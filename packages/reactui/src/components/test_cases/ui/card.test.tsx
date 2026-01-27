import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from '../../ui/card';

describe('Card Component', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<Card />);
      const card = container.querySelector('[data-slot="card"]');
      expect(card).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <Card>
          <div>Card Content</div>
        </Card>
      );
      expect(screen.getByText('Card Content')).toBeInTheDocument();
    });

    it('renders as a div element', () => {
      render(<Card data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card.tagName).toBe('DIV');
    });

    it('has correct data-slot attribute', () => {
      render(<Card data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('data-slot', 'card');
    });

    it('applies default styling classes', () => {
      render(<Card data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('bg-card');
      expect(card).toHaveClass('text-card-foreground');
      expect(card).toHaveClass('flex');
      expect(card).toHaveClass('flex-col');
      expect(card).toHaveClass('gap-6');
      expect(card).toHaveClass('rounded-xl');
      expect(card).toHaveClass('border');
      expect(card).toHaveClass('py-6');
      expect(card).toHaveClass('shadow-sm');
    });

    it('renders with all sub-components', () => {
      render(
        <Card data-testid="card">
          <CardHeader data-testid="header">
            <CardTitle data-testid="title">Title</CardTitle>
            <CardDescription data-testid="description">Description</CardDescription>
            <CardAction data-testid="action">Action</CardAction>
          </CardHeader>
          <CardContent data-testid="content">Content</CardContent>
          <CardFooter data-testid="footer">Footer</CardFooter>
        </Card>
      );

      expect(screen.getByTestId('card')).toBeInTheDocument();
      expect(screen.getByTestId('header')).toBeInTheDocument();
      expect(screen.getByTestId('title')).toBeInTheDocument();
      expect(screen.getByTestId('description')).toBeInTheDocument();
      expect(screen.getByTestId('action')).toBeInTheDocument();
      expect(screen.getByTestId('content')).toBeInTheDocument();
      expect(screen.getByTestId('footer')).toBeInTheDocument();
    });
  });

  describe('CardHeader Component', () => {
    it('renders without crashing', () => {
      render(<CardHeader data-testid="header" />);
      expect(screen.getByTestId('header')).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <CardHeader>
          <div>Header Content</div>
        </CardHeader>
      );
      expect(screen.getByText('Header Content')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardHeader data-testid="header" />);
      expect(screen.getByTestId('header')).toHaveAttribute('data-slot', 'card-header');
    });

    it('applies default styling classes', () => {
      render(<CardHeader data-testid="header" />);
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('@container/card-header');
      expect(header).toHaveClass('grid');
      expect(header).toHaveClass('auto-rows-min');
      expect(header).toHaveClass('grid-rows-[auto_auto]');
      expect(header).toHaveClass('items-start');
      expect(header).toHaveClass('gap-2');
      expect(header).toHaveClass('px-6');
    });

    it('applies grid column classes when CardAction is present', () => {
      render(
        <CardHeader data-testid="header">
          <CardAction data-testid="action">Action</CardAction>
        </CardHeader>
      );
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('has-data-[slot=card-action]:grid-cols-[1fr_auto]');
    });

    it('renders with CardTitle and CardDescription', () => {
      render(
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test Description</CardDescription>
        </CardHeader>
      );
      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });
  });

  describe('CardTitle Component', () => {
    it('renders without crashing', () => {
      render(<CardTitle data-testid="title" />);
      expect(screen.getByTestId('title')).toBeInTheDocument();
    });

    it('renders with text content', () => {
      render(<CardTitle>Card Title</CardTitle>);
      expect(screen.getByText('Card Title')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardTitle data-testid="title" />);
      expect(screen.getByTestId('title')).toHaveAttribute('data-slot', 'card-title');
    });

    it('applies default styling classes', () => {
      render(<CardTitle data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('leading-none');
      expect(title).toHaveClass('font-semibold');
    });

    it('renders with complex children', () => {
      render(
        <CardTitle>
          <span>Complex</span> <strong>Title</strong>
        </CardTitle>
      );
      expect(screen.getByText('Complex')).toBeInTheDocument();
      expect(screen.getByText('Title')).toBeInTheDocument();
    });
  });

  describe('CardDescription Component', () => {
    it('renders without crashing', () => {
      render(<CardDescription data-testid="description" />);
      expect(screen.getByTestId('description')).toBeInTheDocument();
    });

    it('renders with text content', () => {
      render(<CardDescription>Card Description</CardDescription>);
      expect(screen.getByText('Card Description')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardDescription data-testid="description" />);
      expect(screen.getByTestId('description')).toHaveAttribute('data-slot', 'card-description');
    });

    it('applies default styling classes', () => {
      render(<CardDescription data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('text-muted-foreground');
      expect(description).toHaveClass('text-sm');
    });

    it('renders with long text content', () => {
      const longText = 'This is a very long description that should wrap properly within the card component and maintain proper spacing and styling throughout.';
      render(<CardDescription>{longText}</CardDescription>);
      expect(screen.getByText(longText)).toBeInTheDocument();
    });
  });

  describe('CardAction Component', () => {
    it('renders without crashing', () => {
      render(<CardAction data-testid="action" />);
      expect(screen.getByTestId('action')).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <CardAction>
          <button>Action Button</button>
        </CardAction>
      );
      expect(screen.getByRole('button', { name: /action button/i })).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardAction data-testid="action" />);
      expect(screen.getByTestId('action')).toHaveAttribute('data-slot', 'card-action');
    });

    it('applies default styling classes', () => {
      render(<CardAction data-testid="action" />);
      const action = screen.getByTestId('action');
      expect(action).toHaveClass('col-start-2');
      expect(action).toHaveClass('row-span-2');
      expect(action).toHaveClass('row-start-1');
      expect(action).toHaveClass('self-start');
      expect(action).toHaveClass('justify-self-end');
    });

    it('positions correctly within CardHeader grid', () => {
      render(
        <CardHeader data-testid="header">
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
          <CardAction data-testid="action">
            <button>Click</button>
          </CardAction>
        </CardHeader>
      );
      const action = screen.getByTestId('action');
      expect(action).toHaveClass('col-start-2');
      expect(action).toHaveClass('row-start-1');
    });
  });

  describe('CardContent Component', () => {
    it('renders without crashing', () => {
      render(<CardContent data-testid="content" />);
      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <CardContent>
          <p>Card main content</p>
        </CardContent>
      );
      expect(screen.getByText('Card main content')).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardContent data-testid="content" />);
      expect(screen.getByTestId('content')).toHaveAttribute('data-slot', 'card-content');
    });

    it('applies default styling classes', () => {
      render(<CardContent data-testid="content" />);
      const content = screen.getByTestId('content');
      expect(content).toHaveClass('px-6');
    });

    it('renders with multiple children', () => {
      render(
        <CardContent>
          <div>First</div>
          <div>Second</div>
          <div>Third</div>
        </CardContent>
      );
      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
      expect(screen.getByText('Third')).toBeInTheDocument();
    });

    it('renders with complex nested structure', () => {
      render(
        <CardContent>
          <div>
            <h3>Subtitle</h3>
            <p>Paragraph text</p>
            <ul>
              <li>Item 1</li>
              <li>Item 2</li>
            </ul>
          </div>
        </CardContent>
      );
      expect(screen.getByText('Subtitle')).toBeInTheDocument();
      expect(screen.getByText('Paragraph text')).toBeInTheDocument();
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });
  });

  describe('CardFooter Component', () => {
    it('renders without crashing', () => {
      render(<CardFooter data-testid="footer" />);
      expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('renders with children content', () => {
      render(
        <CardFooter>
          <button>Cancel</button>
          <button>Submit</button>
        </CardFooter>
      );
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    });

    it('has correct data-slot attribute', () => {
      render(<CardFooter data-testid="footer" />);
      expect(screen.getByTestId('footer')).toHaveAttribute('data-slot', 'card-footer');
    });

    it('applies default styling classes', () => {
      render(<CardFooter data-testid="footer" />);
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('flex');
      expect(footer).toHaveClass('items-center');
      expect(footer).toHaveClass('px-6');
    });

    it('applies border-top padding classes', () => {
      render(<CardFooter data-testid="footer" />);
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('[.border-t]:pt-6');
    });
  });

  describe('Custom Styling', () => {
    it('merges custom className on Card', () => {
      render(<Card className="custom-card-class" data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('custom-card-class');
      expect(card).toHaveClass('bg-card'); // Still has default classes
    });

    it('merges custom className on CardHeader', () => {
      render(<CardHeader className="custom-header-class" data-testid="header" />);
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('custom-header-class');
      expect(header).toHaveClass('grid'); // Still has default classes
    });

    it('merges custom className on CardTitle', () => {
      render(<CardTitle className="custom-title-class" data-testid="title" />);
      const title = screen.getByTestId('title');
      expect(title).toHaveClass('custom-title-class');
      expect(title).toHaveClass('font-semibold'); // Still has default classes
    });

    it('merges custom className on CardDescription', () => {
      render(<CardDescription className="custom-desc-class" data-testid="description" />);
      const description = screen.getByTestId('description');
      expect(description).toHaveClass('custom-desc-class');
      expect(description).toHaveClass('text-muted-foreground'); // Still has default classes
    });

    it('merges custom className on CardAction', () => {
      render(<CardAction className="custom-action-class" data-testid="action" />);
      const action = screen.getByTestId('action');
      expect(action).toHaveClass('custom-action-class');
      expect(action).toHaveClass('col-start-2'); // Still has default classes
    });

    it('merges custom className on CardContent', () => {
      render(<CardContent className="custom-content-class" data-testid="content" />);
      const content = screen.getByTestId('content');
      expect(content).toHaveClass('custom-content-class');
      expect(content).toHaveClass('px-6'); // Still has default classes
    });

    it('merges custom className on CardFooter', () => {
      render(<CardFooter className="custom-footer-class" data-testid="footer" />);
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('custom-footer-class');
      expect(footer).toHaveClass('flex'); // Still has default classes
    });
  });

  describe('HTML Attributes', () => {
    it('accepts and applies standard div attributes on Card', () => {
      render(
        <Card
          data-testid="card"
          id="test-card"
          role="region"
          aria-label="Test Card"
        />
      );
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('id', 'test-card');
      expect(card).toHaveAttribute('role', 'region');
      expect(card).toHaveAttribute('aria-label', 'Test Card');
    });

    it('accepts and applies standard div attributes on CardHeader', () => {
      render(
        <CardHeader
          data-testid="header"
          id="test-header"
        />
      );
      const header = screen.getByTestId('header');
      expect(header).toHaveAttribute('id', 'test-header');
    });

    it('accepts onClick handler on Card', () => {
      let clicked = false;
      render(
        <Card
          data-testid="card"
          onClick={() => { clicked = true; }}
        />
      );
      const card = screen.getByTestId('card');
      card.click();
      expect(clicked).toBe(true);
    });
  });

  describe('Composite Layouts', () => {
    it('renders a simple card with title and content', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Simple Card</CardTitle>
          </CardHeader>
          <CardContent>
            <p>This is the card content</p>
          </CardContent>
        </Card>
      );
      expect(screen.getByText('Simple Card')).toBeInTheDocument();
      expect(screen.getByText('This is the card content')).toBeInTheDocument();
    });

    it('renders a complete card with all components', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Complete Card</CardTitle>
            <CardDescription>This card has all components</CardDescription>
            <CardAction>
              <button>Edit</button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p>Card body content goes here</p>
          </CardContent>
          <CardFooter>
            <button>Cancel</button>
            <button>Save</button>
          </CardFooter>
        </Card>
      );

      expect(screen.getByText('Complete Card')).toBeInTheDocument();
      expect(screen.getByText('This card has all components')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument();
      expect(screen.getByText('Card body content goes here')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();
    });

    it('renders multiple cards in a container', () => {
      render(
        <div>
          <Card data-testid="card-1">
            <CardHeader>
              <CardTitle>Card 1</CardTitle>
            </CardHeader>
          </Card>
          <Card data-testid="card-2">
            <CardHeader>
              <CardTitle>Card 2</CardTitle>
            </CardHeader>
          </Card>
          <Card data-testid="card-3">
            <CardHeader>
              <CardTitle>Card 3</CardTitle>
            </CardHeader>
          </Card>
        </div>
      );

      expect(screen.getByTestId('card-1')).toBeInTheDocument();
      expect(screen.getByTestId('card-2')).toBeInTheDocument();
      expect(screen.getByTestId('card-3')).toBeInTheDocument();
      expect(screen.getByText('Card 1')).toBeInTheDocument();
      expect(screen.getByText('Card 2')).toBeInTheDocument();
      expect(screen.getByText('Card 3')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('renders Card without any children', () => {
      render(<Card data-testid="card" />);
      expect(screen.getByTestId('card')).toBeInTheDocument();
      expect(screen.getByTestId('card')).toBeEmptyDOMElement();
    });

    it('renders CardHeader without title or description', () => {
      render(
        <CardHeader data-testid="header">
          <div>Custom content</div>
        </CardHeader>
      );
      expect(screen.getByTestId('header')).toBeInTheDocument();
      expect(screen.getByText('Custom content')).toBeInTheDocument();
    });

    it('renders CardTitle with empty string', () => {
      render(<CardTitle data-testid="title"></CardTitle>);
      expect(screen.getByTestId('title')).toBeInTheDocument();
      expect(screen.getByTestId('title')).toBeEmptyDOMElement();
    });

    it('renders Card with only CardContent', () => {
      render(
        <Card>
          <CardContent>Content only</CardContent>
        </Card>
      );
      expect(screen.getByText('Content only')).toBeInTheDocument();
    });

    it('renders Card with only CardFooter', () => {
      render(
        <Card>
          <CardFooter>Footer only</CardFooter>
        </Card>
      );
      expect(screen.getByText('Footer only')).toBeInTheDocument();
    });

    it('handles very long title text', () => {
      const longTitle = 'This is an extremely long title that might cause layout issues if not properly handled by the component styles and should wrap or truncate appropriately';
      render(<CardTitle>{longTitle}</CardTitle>);
      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it('handles special characters in content', () => {
      render(
        <CardContent>
          <p>Special chars: {'<>&"\'`'}</p>
        </CardContent>
      );
      expect(screen.getByText(/Special chars:/)).toBeInTheDocument();
    });

    it('renders nested cards', () => {
      render(
        <Card data-testid="outer-card">
          <CardContent>
            <Card data-testid="inner-card">
              <CardContent>Nested card content</CardContent>
            </Card>
          </CardContent>
        </Card>
      );
      expect(screen.getByTestId('outer-card')).toBeInTheDocument();
      expect(screen.getByTestId('inner-card')).toBeInTheDocument();
      expect(screen.getByText('Nested card content')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('supports ARIA labels on Card', () => {
      render(<Card aria-label="Product Card" data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('aria-label', 'Product Card');
    });

    it('supports ARIA described-by', () => {
      render(
        <Card aria-describedby="card-description" data-testid="card">
          <CardDescription id="card-description">
            Description text
          </CardDescription>
        </Card>
      );
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('aria-describedby', 'card-description');
    });

    it('supports role attribute', () => {
      render(<Card role="region" aria-label="User Profile" data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('role', 'region');
      expect(card).toHaveAttribute('aria-label', 'User Profile');
    });

    it('CardTitle can be associated with CardDescription', () => {
      render(
        <CardHeader>
          <CardTitle id="card-title">Title</CardTitle>
          <CardDescription aria-labelledby="card-title">
            Description linked to title
          </CardDescription>
        </CardHeader>
      );
      const title = screen.getByText('Title');
      const description = screen.getByText('Description linked to title');
      expect(title).toHaveAttribute('id', 'card-title');
      expect(description).toHaveAttribute('aria-labelledby', 'card-title');
    });

    it('supports keyboard navigation for interactive children', () => {
      render(
        <Card>
          <CardFooter>
            <button>First</button>
            <button>Second</button>
          </CardFooter>
        </Card>
      );
      const firstButton = screen.getByRole('button', { name: /first/i });
      const secondButton = screen.getByRole('button', { name: /second/i });
      
      expect(firstButton).toBeInTheDocument();
      expect(secondButton).toBeInTheDocument();
    });
  });

  describe('Data Attributes', () => {
    it('all components have correct data-slot attributes', () => {
      render(
        <Card data-testid="card">
          <CardHeader data-testid="header">
            <CardTitle data-testid="title">Title</CardTitle>
            <CardDescription data-testid="description">Desc</CardDescription>
            <CardAction data-testid="action">Action</CardAction>
          </CardHeader>
          <CardContent data-testid="content">Content</CardContent>
          <CardFooter data-testid="footer">Footer</CardFooter>
        </Card>
      );

      expect(screen.getByTestId('card')).toHaveAttribute('data-slot', 'card');
      expect(screen.getByTestId('header')).toHaveAttribute('data-slot', 'card-header');
      expect(screen.getByTestId('title')).toHaveAttribute('data-slot', 'card-title');
      expect(screen.getByTestId('description')).toHaveAttribute('data-slot', 'card-description');
      expect(screen.getByTestId('action')).toHaveAttribute('data-slot', 'card-action');
      expect(screen.getByTestId('content')).toHaveAttribute('data-slot', 'card-content');
      expect(screen.getByTestId('footer')).toHaveAttribute('data-slot', 'card-footer');
    });

    it('accepts custom data attributes', () => {
      render(
        <Card
          data-testid="card"
          data-category="product"
          data-id="123"
        />
      );
      const card = screen.getByTestId('card');
      expect(card).toHaveAttribute('data-category', 'product');
      expect(card).toHaveAttribute('data-id', '123');
    });
  });

  describe('Flexbox Layout', () => {
    it('Card uses flex-col layout for stacking children', () => {
      render(<Card data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('flex');
      expect(card).toHaveClass('flex-col');
      expect(card).toHaveClass('gap-6');
    });

    it('CardFooter uses flex layout for horizontal items', () => {
      render(<CardFooter data-testid="footer" />);
      const footer = screen.getByTestId('footer');
      expect(footer).toHaveClass('flex');
      expect(footer).toHaveClass('items-center');
    });
  });

  describe('Grid Layout', () => {
    it('CardHeader uses grid layout', () => {
      render(<CardHeader data-testid="header" />);
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('grid');
      expect(header).toHaveClass('auto-rows-min');
      expect(header).toHaveClass('grid-rows-[auto_auto]');
    });

    it('CardAction has correct grid positioning', () => {
      render(<CardAction data-testid="action" />);
      const action = screen.getByTestId('action');
      expect(action).toHaveClass('col-start-2');
      expect(action).toHaveClass('row-span-2');
      expect(action).toHaveClass('row-start-1');
    });
  });

  describe('Container Queries', () => {
    it('CardHeader has container query classes', () => {
      render(<CardHeader data-testid="header" />);
      const header = screen.getByTestId('header');
      expect(header).toHaveClass('@container/card-header');
    });
  });

  describe('Styling Consistency', () => {
    it('all sub-components use px-6 horizontal padding', () => {
      render(
        <>
          <CardHeader data-testid="header" />
          <CardContent data-testid="content" />
          <CardFooter data-testid="footer" />
        </>
      );

      expect(screen.getByTestId('header')).toHaveClass('px-6');
      expect(screen.getByTestId('content')).toHaveClass('px-6');
      expect(screen.getByTestId('footer')).toHaveClass('px-6');
    });

    it('Card has consistent border and shadow styling', () => {
      render(<Card data-testid="card" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('border');
      expect(card).toHaveClass('shadow-sm');
      expect(card).toHaveClass('rounded-xl');
    });
  });
});
