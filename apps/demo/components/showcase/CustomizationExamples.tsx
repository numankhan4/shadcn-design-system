'use client';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label
} from '@c4/reactui';
import React from 'react';

export function CustomizationExamples() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Component Customization</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Learn how to customize components at the application level using Tailwind classes, 
          CSS variables, and component variants.
        </p>
      </div>

      {/* Button Customizations */}
      <Card>
        <CardHeader>
          <CardTitle>Button Customizations</CardTitle>
          <CardDescription>
            Examples of how to create custom button styles using Tailwind CSS classes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Gradient Buttons */}
          <div>
            <h4 className="font-medium mb-3">Gradient Buttons</h4>
            <div className="flex flex-wrap gap-2">
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                Purple Gradient
              </Button>
              <Button className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600">
                Blue Gradient
              </Button>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                Orange Gradient
              </Button>
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              <code className="bg-muted px-2 py-1 rounded">
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              </code>
            </div>
          </div>

          {/* Rounded & Shadow Buttons */}
          <div>
            <h4 className="font-medium mb-3">Custom Shapes & Effects</h4>
            <div className="flex flex-wrap gap-2">
              <Button className="rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                Rounded Full
              </Button>
              <Button className="rounded-none border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground">
                Sharp Border
              </Button>
              <Button className="relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700">
                Shine Effect
              </Button>
            </div>
          </div>

          {/* Size Variations */}
          <div>
            <h4 className="font-medium mb-3">Custom Sizes</h4>
            <div className="flex flex-wrap gap-2 items-end">
              <Button className="h-6 px-2 text-xs">Extra Small</Button>
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button className="h-14 px-8 text-lg">Extra Large</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Input Customizations */}
      <Card>
        <CardHeader>
          <CardTitle>Input Customizations</CardTitle>
          <CardDescription>
            Custom input styles and variations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Floating Label Style</Label>
              <div className="relative mt-1">
                <Input 
                  placeholder=" "
                  className="peer placeholder-transparent border-2 focus:border-primary"
                />
                <label className="absolute left-2 -top-2.5 bg-background px-1 text-sm text-muted-foreground transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-2 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-primary">
                  Email Address
                </label>
              </div>
            </div>

            <div>
              <Label>Rounded Input</Label>
              <Input 
                placeholder="Rounded input..."
                className="rounded-full border-2 px-4"
              />
            </div>

            <div>
              <Label>Gradient Border</Label>
              <div className="relative">
                <Input 
                  placeholder="Gradient border..."
                  className="border-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 p-[2px] rounded-lg"
                />
                <Input 
                  placeholder="Gradient border..."
                  className="absolute inset-[2px] bg-background rounded-md"
                />
              </div>
            </div>

            <div>
              <Label>Icon Input</Label>
              <div className="relative">
                <Input 
                  placeholder="Search..."
                  className="pl-10"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  🔍
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Badge Customizations */}
      <Card>
        <CardHeader>
          <CardTitle>Badge Customizations</CardTitle>
          <CardDescription>
            Creative badge styles for different use cases
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-3">Status Badges</h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-green-500 hover:bg-green-600">
                ✓ Active
              </Badge>
              <Badge className="bg-yellow-500 hover:bg-yellow-600 text-yellow-900">
                ⏳ Pending
              </Badge>
              <Badge className="bg-red-500 hover:bg-red-600">
                ✗ Inactive
              </Badge>
              <Badge className="bg-blue-500 hover:bg-blue-600">
                📝 Draft
              </Badge>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">Pill Badges</h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="rounded-full px-3">React</Badge>
              <Badge className="rounded-full px-3 bg-blue-100 text-blue-800 hover:bg-blue-200">
                TypeScript
              </Badge>
              <Badge className="rounded-full px-3 bg-purple-100 text-purple-800 hover:bg-purple-200">
                Tailwind
              </Badge>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3">Count Badges</h4>
            <div className="flex flex-wrap gap-4">
              <div className="relative inline-block">
                <Button variant="outline">Messages</Button>
                <Badge className="absolute -top-2 -right-2 px-2 min-w-[1.25rem] h-5 flex items-center justify-center text-xs">
                  3
                </Badge>
              </div>
              <div className="relative inline-block">
                <Button variant="outline">Notifications</Button>
                <Badge className="absolute -top-2 -right-2 px-2 min-w-[1.25rem] h-5 flex items-center justify-center text-xs bg-red-500">
                  12
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card Customizations */}
      <Card>
        <CardHeader>
          <CardTitle>Card Customizations</CardTitle>
          <CardDescription>
            Different card styles and layouts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Glassmorphism Card */}
            <Card className="backdrop-blur-sm bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Glassmorphism</CardTitle>
                <CardDescription className="text-white/80">
                  Modern glass effect
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/90">Backdrop blur with transparency</p>
              </CardContent>
            </Card>

            {/* Gradient Card */}
            <Card className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white border-0">
              <CardHeader>
                <CardTitle>Gradient Card</CardTitle>
                <CardDescription className="text-white/80">
                  Colorful gradient background
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white/90">Eye-catching design</p>
              </CardContent>
            </Card>

            {/* Elevated Card */}
            <Card className="shadow-2xl hover:shadow-3xl transition-shadow duration-300 border-2">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>
                  Heavy shadow effect
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Deep shadow for emphasis</p>
              </CardContent>
            </Card>
          </div>

          {/* Horizontal Card */}
          <Card className="flex flex-row items-center space-x-4 p-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              HC
            </div>
            <div>
              <CardTitle>Horizontal Card Layout</CardTitle>
              <CardDescription>
                Cards can be arranged horizontally for different layouts
              </CardDescription>
            </div>
          </Card>
        </CardContent>
      </Card>

      {/* CSS Variables Customization */}
      <Card>
        <CardHeader>
          <CardTitle>CSS Variables Customization</CardTitle>
          <CardDescription>
            How to override design system colors using CSS variables
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">Override Theme Colors</h4>
            <pre className="text-sm overflow-x-auto">
              <code>{`/* In your app's CSS file */
:root {
  --primary: 350 100% 50%;        /* Custom red primary */
  --secondary: 280 100% 70%;      /* Custom purple secondary */
  --accent: 120 100% 40%;         /* Custom green accent */
}

/* Or for specific sections */
.custom-section {
  --primary: 200 100% 50%;        /* Custom blue for this section */
}`}</code>
            </pre>
          </div>

          <div className="flex gap-2">
            <Button 
              style={{ 
                '--primary': '350 100% 50%',
                '--primary-foreground': '0 0% 100%'
              } as React.CSSProperties}
            >
              Red Override
            </Button>
            <Button 
              style={{ 
                '--primary': '280 100% 70%',
                '--primary-foreground': '0 0% 100%'
              } as React.CSSProperties}
            >
              Purple Override
            </Button>
            <Button 
              style={{ 
                '--primary': '120 100% 40%',
                '--primary-foreground': '0 0% 100%'
              } as React.CSSProperties}
            >
              Green Override
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}