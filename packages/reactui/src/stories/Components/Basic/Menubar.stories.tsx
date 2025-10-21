import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { 
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarLabel,
} from "../../../components/ui/menubar";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";

interface MenubarPlaygroundProps {
  size: 'sm' | 'md' | 'lg';
  variant: 'default' | 'subtle' | 'outline';
  showShortcuts: boolean;
  showSeparators: boolean;
  disabled: boolean;
  menuStructure: 'simple' | 'full' | 'minimal';
  enableCheckboxes: boolean;
  enableRadioGroups: boolean;
  enableSubmenus: boolean;
}

const meta: Meta<MenubarPlaygroundProps> = {
  title: 'Components/Basic/Menubar',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands. Built on Radix UI Menubar primitive with full keyboard navigation.'
      }
    },
    // Visual testing configuration
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the menubar',
      name: 'Size',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'subtle', 'outline'],
      description: 'Visual style variant of the menubar',
      name: 'Variant',
    },
    showShortcuts: {
      control: 'boolean',
      description: 'Show keyboard shortcuts in menu items',
      name: 'Show Shortcuts',
    },
    showSeparators: {
      control: 'boolean',
      description: 'Show separators between menu sections',
      name: 'Show Separators',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable all menu items',
      name: 'Disabled',
    },
    menuStructure: {
      control: { type: 'select' },
      options: ['simple', 'full', 'minimal'],
      description: 'Complexity of menu structure',
      name: 'Menu Structure',
    },
    enableCheckboxes: {
      control: 'boolean',
      description: 'Include checkbox menu items',
      name: 'Enable Checkboxes',
    },
    enableRadioGroups: {
      control: 'boolean',
      description: 'Include radio button groups',
      name: 'Enable Radio Groups',
    },
    enableSubmenus: {
      control: 'boolean',
      description: 'Include nested submenus',
      name: 'Enable Submenus',
    },
  },
  args: {
    size: 'md',
    variant: 'default',
    showShortcuts: true,
    showSeparators: true,
    disabled: false,
    menuStructure: 'full',
    enableCheckboxes: true,
    enableRadioGroups: true,
    enableSubmenus: true,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [viewOptions, setViewOptions] = React.useState({
      showSidebar: true,
      showStatusBar: false,
      showToolbar: true,
    });

    const [theme, setTheme] = React.useState('light');
    const [layout, setLayout] = React.useState('default');

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'h-8 text-xs [&>button]:px-2 [&>button]:py-1 [&>button]:text-xs';
        case 'lg':
          return 'h-12 text-base [&>button]:px-4 [&>button]:py-2 [&>button]:text-base';
        default:
          return 'h-10 text-sm [&>button]:px-3 [&>button]:py-1.5 [&>button]:text-sm';
      }
    };

    const getVariantClasses = () => {
      switch (args.variant) {
        case 'subtle':
          return 'bg-muted/30 border-muted';
        case 'outline':
          return 'bg-transparent border-2';
        default:
          return '';
      }
    };

    const getMenuItems = () => {
      switch (args.menuStructure) {
        case 'minimal':
          return ['File', 'Edit'];
        case 'simple':
          return ['File', 'Edit', 'View'];
        default:
          return ['File', 'Edit', 'View', 'Tools', 'Help'];
      }
    };

    const handleViewToggle = (option: keyof typeof viewOptions) => {
      setViewOptions(prev => ({
        ...prev,
        [option]: !prev[option]
      }));
    };

    return (
      <div className="space-y-4">
        <Menubar className={`${getSizeClasses()} ${getVariantClasses()}`}>
          {getMenuItems().includes('File') && (
            <MenubarMenu>
              <MenubarTrigger disabled={args.disabled}>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem disabled={args.disabled}>
                  New File
                  {args.showShortcuts && <MenubarShortcut>⌘N</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Open File
                  {args.showShortcuts && <MenubarShortcut>⌘O</MenubarShortcut>}
                </MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>
                  Save
                  {args.showShortcuts && <MenubarShortcut>⌘S</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Save As...
                  {args.showShortcuts && <MenubarShortcut>⌘⇧S</MenubarShortcut>}
                </MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                {args.enableSubmenus && (
                  <MenubarSub>
                    <MenubarSubTrigger disabled={args.disabled}>Export</MenubarSubTrigger>
                    <MenubarSubContent>
                      <MenubarItem disabled={args.disabled}>Export as PDF</MenubarItem>
                      <MenubarItem disabled={args.disabled}>Export as PNG</MenubarItem>
                      <MenubarItem disabled={args.disabled}>Export as SVG</MenubarItem>
                    </MenubarSubContent>
                  </MenubarSub>
                )}
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>
                  Print
                  {args.showShortcuts && <MenubarShortcut>⌘P</MenubarShortcut>}
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          )}

          {getMenuItems().includes('Edit') && (
            <MenubarMenu>
              <MenubarTrigger disabled={args.disabled}>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem disabled={args.disabled}>
                  Undo
                  {args.showShortcuts && <MenubarShortcut>⌘Z</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Redo
                  {args.showShortcuts && <MenubarShortcut>⌘⇧Z</MenubarShortcut>}
                </MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>
                  Cut
                  {args.showShortcuts && <MenubarShortcut>⌘X</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Copy
                  {args.showShortcuts && <MenubarShortcut>⌘C</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Paste
                  {args.showShortcuts && <MenubarShortcut>⌘V</MenubarShortcut>}
                </MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>
                  Select All
                  {args.showShortcuts && <MenubarShortcut>⌘A</MenubarShortcut>}
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          )}

          {getMenuItems().includes('View') && (
            <MenubarMenu>
              <MenubarTrigger disabled={args.disabled}>View</MenubarTrigger>
              <MenubarContent>
                {args.enableCheckboxes && (
                  <>
                    <MenubarCheckboxItem
                      checked={viewOptions.showSidebar}
                      onCheckedChange={() => handleViewToggle('showSidebar')}
                      disabled={args.disabled}
                    >
                      Show Sidebar
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem
                      checked={viewOptions.showStatusBar}
                      onCheckedChange={() => handleViewToggle('showStatusBar')}
                      disabled={args.disabled}
                    >
                      Show Status Bar
                    </MenubarCheckboxItem>
                    <MenubarCheckboxItem
                      checked={viewOptions.showToolbar}
                      onCheckedChange={() => handleViewToggle('showToolbar')}
                      disabled={args.disabled}
                    >
                      Show Toolbar
                    </MenubarCheckboxItem>
                    {args.showSeparators && <MenubarSeparator />}
                  </>
                )}
                <MenubarItem disabled={args.disabled}>
                  Zoom In
                  {args.showShortcuts && <MenubarShortcut>⌘+</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Zoom Out
                  {args.showShortcuts && <MenubarShortcut>⌘-</MenubarShortcut>}
                </MenubarItem>
                <MenubarItem disabled={args.disabled}>
                  Reset Zoom
                  {args.showShortcuts && <MenubarShortcut>⌘0</MenubarShortcut>}
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          )}

          {getMenuItems().includes('Tools') && (
            <MenubarMenu>
              <MenubarTrigger disabled={args.disabled}>Tools</MenubarTrigger>
              <MenubarContent>
                <MenubarItem disabled={args.disabled}>Settings</MenubarItem>
                <MenubarItem disabled={args.disabled}>Preferences</MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                {args.enableRadioGroups && (
                  <>
                    <MenubarLabel>Theme</MenubarLabel>
                    <MenubarRadioGroup value={theme} onValueChange={setTheme}>
                      <MenubarRadioItem value="light" disabled={args.disabled}>
                        Light
                      </MenubarRadioItem>
                      <MenubarRadioItem value="dark" disabled={args.disabled}>
                        Dark
                      </MenubarRadioItem>
                      <MenubarRadioItem value="system" disabled={args.disabled}>
                        System
                      </MenubarRadioItem>
                    </MenubarRadioGroup>
                    {args.showSeparators && <MenubarSeparator />}
                    <MenubarLabel>Layout</MenubarLabel>
                    <MenubarRadioGroup value={layout} onValueChange={setLayout}>
                      <MenubarRadioItem value="default" disabled={args.disabled}>
                        Default
                      </MenubarRadioItem>
                      <MenubarRadioItem value="compact" disabled={args.disabled}>
                        Compact
                      </MenubarRadioItem>
                      <MenubarRadioItem value="comfortable" disabled={args.disabled}>
                        Comfortable
                      </MenubarRadioItem>
                    </MenubarRadioGroup>
                    {args.showSeparators && <MenubarSeparator />}
                  </>
                )}
                <MenubarItem disabled={args.disabled}>Extensions</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          )}

          {getMenuItems().includes('Help') && (
            <MenubarMenu>
              <MenubarTrigger disabled={args.disabled}>Help</MenubarTrigger>
              <MenubarContent>
                <MenubarItem disabled={args.disabled}>Documentation</MenubarItem>
                <MenubarItem disabled={args.disabled}>Keyboard Shortcuts</MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>Report Bug</MenubarItem>
                <MenubarItem disabled={args.disabled}>Contact Support</MenubarItem>
                {args.showSeparators && <MenubarSeparator />}
                <MenubarItem disabled={args.disabled}>About</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          )}
        </Menubar>

        <div className="text-xs text-muted-foreground space-y-1">
          <p>Current theme: {theme}</p>
          <p>Current layout: {layout}</p>
          <p>View options: {Object.entries(viewOptions).filter(([_, value]) => value).map(([key]) => key).join(', ') || 'None'}</p>
        </div>
      </div>
    );
  },
};

// Default menubar
export const Default: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>New Window</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Share</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Print</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⌘⇧Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Cut <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Copy <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Paste <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Show Sidebar</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>
            Show Status Bar
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem>Hide Toolbar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default menubar with File, Edit, and View menus including shortcuts and checkboxes.'
      }
    }
  }
};

// Simple menu structure
export const SimpleStructure: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New</MenubarItem>
          <MenubarItem>Open</MenubarItem>
          <MenubarItem>Save</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Exit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Cut</MenubarItem>
          <MenubarItem>Copy</MenubarItem>
          <MenubarItem>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Zoom In</MenubarItem>
          <MenubarItem>Zoom Out</MenubarItem>
          <MenubarItem>Full Screen</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Simple menubar structure with basic File, Edit, and View operations.'
      }
    }
  }
};

// With keyboard shortcuts
export const WithKeyboardShortcuts: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New File <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open File <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Save <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Save As... <MenubarShortcut>⌘⇧S</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⌘⇧Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Cut <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Copy <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Paste <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Select All <MenubarShortcut>⌘A</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Find <MenubarShortcut>⌘F</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Replace <MenubarShortcut>⌘H</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Menubar with comprehensive keyboard shortcuts to help users learn faster workflows.'
      }
    }
  }
};

// Checkbox toggles
export const CheckboxToggles: Story = {
  render: () => {
    const [showSidebar, setShowSidebar] = React.useState(true);
    const [showStatusBar, setShowStatusBar] = React.useState(false);
    const [showToolbar, setShowToolbar] = React.useState(true);
    const [showMinimap, setShowMinimap] = React.useState(false);

    return (
      <div className="space-y-4">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem 
                checked={showSidebar}
                onCheckedChange={setShowSidebar}
              >
                Show Sidebar
              </MenubarCheckboxItem>
              <MenubarCheckboxItem 
                checked={showStatusBar}
                onCheckedChange={setShowStatusBar}
              >
                Show Status Bar
              </MenubarCheckboxItem>
              <MenubarCheckboxItem 
                checked={showToolbar}
                onCheckedChange={setShowToolbar}
              >
                Show Toolbar
              </MenubarCheckboxItem>
              <MenubarCheckboxItem 
                checked={showMinimap}
                onCheckedChange={setShowMinimap}
              >
                Show Minimap
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarItem>Toggle Full Screen</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Options</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem defaultChecked>
                Word Wrap
              </MenubarCheckboxItem>
              <MenubarCheckboxItem>
                Line Numbers
              </MenubarCheckboxItem>
              <MenubarCheckboxItem defaultChecked>
                Auto Save
              </MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>

        <Card>
          <CardHeader>
            <CardTitle>Current View Settings</CardTitle>
            <CardDescription>View options controlled by the menubar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div>Sidebar: {showSidebar ? 'Visible' : 'Hidden'}</div>
              <div>Status Bar: {showStatusBar ? 'Visible' : 'Hidden'}</div>
              <div>Toolbar: {showToolbar ? 'Visible' : 'Hidden'}</div>
              <div>Minimap: {showMinimap ? 'Visible' : 'Hidden'}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox menu items for toggling view options and feature states.'
      }
    }
  }
};

// Nested submenus
export const NestedSubmenus: Story = {
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New File</MenubarItem>
          <MenubarItem>Open File</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Recent Files</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>project.tsx</MenubarItem>
              <MenubarItem>components.tsx</MenubarItem>
              <MenubarItem>utils.ts</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Clear Recent</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Export as PDF</MenubarItem>
              <MenubarItem>Export as PNG</MenubarItem>
              <MenubarItem>Export as SVG</MenubarItem>
              <MenubarSeparator />
              <MenubarSub>
                <MenubarSubTrigger>Advanced Export</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>High Quality PNG</MenubarItem>
                  <MenubarItem>Compressed PDF</MenubarItem>
                  <MenubarItem>Optimized SVG</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>Print</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Insert</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Text</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Heading</MenubarItem>
              <MenubarItem>Paragraph</MenubarItem>
              <MenubarItem>Quote</MenubarItem>
              <MenubarItem>Code Block</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger>Media</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Image</MenubarItem>
              <MenubarItem>Video</MenubarItem>
              <MenubarItem>Audio</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Gallery</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger>Layout</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Columns</MenubarItem>
              <MenubarItem>Grid</MenubarItem>
              <MenubarItem>Spacer</MenubarItem>
              <MenubarItem>Divider</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Complex nested submenus for organizing hierarchical functionality.'
      }
    }
  }
};

// Radio button groups
export const RadioButtonGroups: Story = {
  render: () => {
    const [theme, setTheme] = React.useState('light');
    const [layout, setLayout] = React.useState('default');
    const [language, setLanguage] = React.useState('english');

    return (
      <div className="space-y-4">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Preferences</MenubarTrigger>
            <MenubarContent>
              <MenubarLabel>Theme</MenubarLabel>
              <MenubarRadioGroup value={theme} onValueChange={setTheme}>
                <MenubarRadioItem value="light">Light</MenubarRadioItem>
                <MenubarRadioItem value="dark">Dark</MenubarRadioItem>
                <MenubarRadioItem value="system">System</MenubarRadioItem>
              </MenubarRadioGroup>
              <MenubarSeparator />
              <MenubarLabel>Layout</MenubarLabel>
              <MenubarRadioGroup value={layout} onValueChange={setLayout}>
                <MenubarRadioItem value="default">Default</MenubarRadioItem>
                <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
                <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
              </MenubarRadioGroup>
              <MenubarSeparator />
              <MenubarLabel>Language</MenubarLabel>
              <MenubarRadioGroup value={language} onValueChange={setLanguage}>
                <MenubarRadioItem value="english">English</MenubarRadioItem>
                <MenubarRadioItem value="spanish">Español</MenubarRadioItem>
                <MenubarRadioItem value="french">Français</MenubarRadioItem>
                <MenubarRadioItem value="german">Deutsch</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarLabel>Zoom Level</MenubarLabel>
              <MenubarRadioGroup defaultValue="100">
                <MenubarRadioItem value="50">50%</MenubarRadioItem>
                <MenubarRadioItem value="75">75%</MenubarRadioItem>
                <MenubarRadioItem value="100">100%</MenubarRadioItem>
                <MenubarRadioItem value="125">125%</MenubarRadioItem>
                <MenubarRadioItem value="150">150%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>

        <Card>
          <CardHeader>
            <CardTitle>Current Settings</CardTitle>
            <CardDescription>Settings controlled by radio button groups</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div>Theme: <span className="font-medium capitalize">{theme}</span></div>
              <div>Layout: <span className="font-medium capitalize">{layout}</span></div>
              <div>Language: <span className="font-medium capitalize">{language}</span></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Radio button groups for single-choice options like themes, layouts, and settings.'
      }
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium mb-3">Small</h4>
        <Menubar className="h-8 text-xs [&>button]:px-2 [&>button]:py-1 [&>button]:text-xs">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New</MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarItem>Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Cut</MenubarItem>
              <MenubarItem>Copy</MenubarItem>
              <MenubarItem>Paste</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Medium (Default)</h4>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New</MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarItem>Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Cut</MenubarItem>
              <MenubarItem>Copy</MenubarItem>
              <MenubarItem>Paste</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Large</h4>
        <Menubar className="h-12 text-base [&>button]:px-4 [&>button]:py-2 [&>button]:text-base">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New</MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarItem>Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Cut</MenubarItem>
              <MenubarItem>Copy</MenubarItem>
              <MenubarItem>Paste</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Menubars in different sizes: small, medium (default), and large.'
      }
    }
  }
};

// Disabled state
export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-3">Fully Disabled Menubar</h4>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger disabled>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem disabled>New</MenubarItem>
              <MenubarItem disabled>Open</MenubarItem>
              <MenubarItem disabled>Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger disabled>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem disabled>Cut</MenubarItem>
              <MenubarItem disabled>Copy</MenubarItem>
              <MenubarItem disabled>Paste</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Partially Disabled Items</h4>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New File</MenubarItem>
              <MenubarItem>Open File</MenubarItem>
              <MenubarItem disabled>Save (No changes)</MenubarItem>
              <MenubarItem disabled>Save As... (No document)</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Print</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem disabled>Undo (Nothing to undo)</MenubarItem>
              <MenubarItem disabled>Redo (Nothing to redo)</MenubarItem>
              <MenubarSeparator />
              <MenubarItem disabled>Cut (No selection)</MenubarItem>
              <MenubarItem disabled>Copy (No selection)</MenubarItem>
              <MenubarItem>Paste</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Select All</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled menubar states - fully disabled and contextually disabled items.'
      }
    }
  }
};

// Desktop application style
export const DesktopApplication: Story = {
  render: () => {
    const [recentFiles] = React.useState([
      'project-config.json',
      'components.tsx', 
      'utils.ts',
      'README.md'
    ]);

    return (
      <div className="space-y-4">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New Project <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Open Project <MenubarShortcut>⌘O</MenubarShortcut>
              </MenubarItem>
              <MenubarSub>
                <MenubarSubTrigger>Recent Projects</MenubarSubTrigger>
                <MenubarSubContent>
                  {recentFiles.map((file, index) => (
                    <MenubarItem key={index}>{file}</MenubarItem>
                  ))}
                  <MenubarSeparator />
                  <MenubarItem>Clear Recent</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem>
                Save <MenubarShortcut>⌘S</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Save All <MenubarShortcut>⌘⇧S</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Close Project</MenubarItem>
              <MenubarItem>
                Exit <MenubarShortcut>⌘Q</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Undo <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Redo <MenubarShortcut>⌘⇧Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Cut <MenubarShortcut>⌘X</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Copy <MenubarShortcut>⌘C</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Paste <MenubarShortcut>⌘V</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>
                Find <MenubarShortcut>⌘F</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Replace <MenubarShortcut>⌘H</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Find in Files <MenubarShortcut>⌘⇧F</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem defaultChecked>Explorer</MenubarCheckboxItem>
              <MenubarCheckboxItem>Search</MenubarCheckboxItem>
              <MenubarCheckboxItem defaultChecked>Git</MenubarCheckboxItem>
              <MenubarCheckboxItem>Extensions</MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarCheckboxItem defaultChecked>Status Bar</MenubarCheckboxItem>
              <MenubarCheckboxItem>Activity Bar</MenubarCheckboxItem>
              <MenubarCheckboxItem defaultChecked>Minimap</MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarItem>
                Toggle Sidebar <MenubarShortcut>⌘B</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Toggle Terminal <MenubarShortcut>⌃`</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Run</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Start Debugging <MenubarShortcut>F5</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Run Without Debugging <MenubarShortcut>⌃F5</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                Stop <MenubarShortcut>⇧F5</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Toggle Breakpoint <MenubarShortcut>F9</MenubarShortcut></MenubarItem>
              <MenubarItem>Step Over <MenubarShortcut>F10</MenubarShortcut></MenubarItem>
              <MenubarItem>Step Into <MenubarShortcut>F11</MenubarShortcut></MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Tools</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Command Palette <MenubarShortcut>⌘⇧P</MenubarShortcut></MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Settings <MenubarShortcut>⌘,</MenubarShortcut></MenubarItem>
              <MenubarItem>Keyboard Shortcuts</MenubarItem>
              <MenubarItem>Extensions</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Developer Tools</MenubarItem>
              <MenubarItem>Reload Window</MenubarItem>
            </MenubarContent>
          </MenubarMenu>

          <MenubarMenu>
            <MenubarTrigger>Help</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Welcome</MenubarItem>
              <MenubarItem>Documentation</MenubarItem>
              <MenubarItem>Keyboard Shortcuts Reference</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Report Issue</MenubarItem>
              <MenubarItem>Request Feature</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>About</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>

        <p className="text-sm text-muted-foreground">
          Complete desktop application-style menubar with all standard menus and keyboard shortcuts.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete desktop application-style menubar following professional software conventions.'
      }
    }
  }
};