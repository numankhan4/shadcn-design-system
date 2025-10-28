interface GenerateCardCodeProps {
  variant?: string;
  showHeader?: boolean;
  showFooter?: boolean;
  showDescription?: boolean;
  showIcon?: boolean;
  cardWidth?: string;
  cardTitle?: string;
  cardDescription?: string;
  cardContent?: string;
}

export function generateCardCode({
  variant = 'basic',
  showHeader = true,
  showFooter = true,
  showDescription = true,
  showIcon = false,
  cardWidth = 'w-96',
  cardTitle = 'Card Title',
  cardDescription = 'This is a card description.',
  cardContent = 'Card content goes here. You can put text, images, forms, or any custom elements.'
}: GenerateCardCodeProps = {}): string {
  let imports = ['Card', 'CardHeader', 'CardTitle', 'CardDescription', 'CardContent', 'CardFooter'];
  
  if (variant === 'form') {
    imports.push('Button', 'Input', 'Label');
  } else if (variant === 'product') {
    imports.push('Button');
  } else if (variant === 'basic' && showFooter) {
    imports.push('Button');
  }

  if (showIcon || variant === 'stats' || variant === 'product') {
    imports.push('Star', 'TrendingUp', 'Users', 'DollarSign', 'Activity');
  }

  const importsString = `import {
  ${imports.slice(0, 6).join(',\n  ')}
} from '@c4/reactui';${imports.length > 6 ? `\nimport { ${imports.slice(6).join(', ')} } from 'lucide-react';` : ''}`;

  const generateHeader = () => {
    if (!showHeader) return '';
    
    if (variant === 'stats') {
      return `        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">${cardTitle}</CardTitle>
          ${showIcon ? '<DollarSign className="h-4 w-4 text-muted-foreground" />' : ''}
        </CardHeader>`;
    }

    if (variant === 'product') {
      return ''; // Product card has header integrated in content
    }

    return `        <CardHeader>
          ${showIcon ? `<div className="flex items-center justify-between">
            <CardTitle>${cardTitle}</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </div>` : `<CardTitle>${cardTitle}</CardTitle>`}
          ${showDescription ? `<CardDescription>${cardDescription}</CardDescription>` : ''}
        </CardHeader>`;
  };

  const generateContent = () => {
    switch (variant) {
      case 'stats':
        return `        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">
            +20.1% from last month
          </p>
        </CardContent>`;

      case 'form':
        return `        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required />
              </div>
            </div>
          </form>
        </CardContent>`;

      case 'product':
        return `        <CardContent className="p-3">
          <div className="aspect-square rounded-md bg-gray-200 mb-2">
            <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
              Product Image
            </div>
          </div>
          <CardTitle className="text-sm mb-1">Wireless Headphones</CardTitle>
          <CardDescription className="text-xs mb-2 line-clamp-2">
            High-quality wireless headphones
          </CardDescription>
          <div className="flex items-center space-x-1 mb-2">
            <div className="flex">
              {[1, 2, 3, 4].map((star) => (
                <Star
                  key={star}
                  className="h-3 w-3 fill-yellow-400 text-yellow-400"
                />
              ))}
              <Star className="h-3 w-3 text-gray-300" />
            </div>
            <span className="text-xs text-muted-foreground">(4.0)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">$199</span>
            <Button size="sm" className="text-xs px-2 py-1 h-7">Add</Button>
          </div>
        </CardContent>`;

      default:
        return `        <CardContent>
          <p>${cardContent}</p>
        </CardContent>`;
    }
  };

  const generateFooter = () => {
    if (!showFooter) return '';

    switch (variant) {
      case 'form':
        return `        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full">
            Login
          </Button>
          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </CardFooter>`;

      case 'product':
        return ''; // Product card has footer integrated in content

      default:
        return `        <CardFooter>
          <Button className="ml-auto">Action</Button>
        </CardFooter>`;
    }
  };

  const header = generateHeader();
  const content = generateContent();
  const footer = generateFooter();

  const cardClassName = cardWidth !== 'w-96' ? ` className="${cardWidth}"` : '';

  const component = `<Card${cardClassName}>
${header ? `${header}\n` : ''}${content}
${footer ? `${footer}\n` : ''}      </Card>`;

  return `${importsString}

export function CardExample() {
  return (
    <div className="flex justify-center items-center p-8">
      ${component}
    </div>
  );
}`;
}