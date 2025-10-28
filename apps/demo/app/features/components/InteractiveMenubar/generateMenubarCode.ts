import { InteractiveMenubarProps } from './InteractiveMenubar';

export const generateMenubarCode = (props: InteractiveMenubarProps): string => {
  const {
    variant = 'default',
    size = 'md',
    showShortcuts = true,
    showSeparators = true,
    enableCheckboxes = true,
    enableRadioGroups = true,
    enableSubmenus = true,
    disabled = false,
    className = '',
  } = props;

  // Build imports
  const imports = `import * as React from 'react';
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
  MenubarLabel
} from '@c4/reactui';`;

  // Helper functions
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-8 text-xs [&>button]:px-2 [&>button]:py-1 [&>button]:text-xs';
      case 'lg':
        return 'h-12 text-base [&>button]:px-4 [&>button]:py-2 [&>button]:text-base';
      default:
        return 'h-10 text-sm [&>button]:px-3 [&>button]:py-1.5 [&>button]:text-sm';
    }
  };

  const getMenuItems = () => {
    switch (variant) {
      case 'simple':
        return ['File', 'Edit'];
      case 'full':
        return ['File', 'Edit', 'View', 'Tools', 'Help'];
      default:
        return ['File', 'Edit', 'View'];
    }
  };

  const menuItems = getMenuItems();
  const sizeClasses = getSizeClasses();

  // Build state declarations
  const stateDeclarations = `  const [viewOptions, setViewOptions] = React.useState({
    showSidebar: true,
    showStatusBar: false,
    showToolbar: true,
  });

  const [theme, setTheme] = React.useState('light');
  const [layout, setLayout] = React.useState('default');

  const handleViewToggle = (option: keyof typeof viewOptions) => {
    setViewOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };`;

  // Build File menu
  const fileMenu = menuItems.includes('File') ? `
        <MenubarMenu>
          <MenubarTrigger${disabled ? ' disabled' : ''}>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem${disabled ? ' disabled' : ''}>
              New File
              ${showShortcuts ? '<MenubarShortcut>⌘N</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Open File
              ${showShortcuts ? '<MenubarShortcut>⌘O</MenubarShortcut>' : ''}
            </MenubarItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>
              Save
              ${showShortcuts ? '<MenubarShortcut>⌘S</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Save As...
              ${showShortcuts ? '<MenubarShortcut>⌘⇧S</MenubarShortcut>' : ''}
            </MenubarItem>
            ${showSeparators && enableSubmenus ? '<MenubarSeparator />' : ''}
            ${enableSubmenus ? `<MenubarSub>
              <MenubarSubTrigger${disabled ? ' disabled' : ''}>Export</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem${disabled ? ' disabled' : ''}>Export as PDF</MenubarItem>
                <MenubarItem${disabled ? ' disabled' : ''}>Export as PNG</MenubarItem>
                <MenubarItem${disabled ? ' disabled' : ''}>Export as SVG</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>` : ''}
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>
              Print
              ${showShortcuts ? '<MenubarShortcut>⌘P</MenubarShortcut>' : ''}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>` : '';

  // Build Edit menu
  const editMenu = menuItems.includes('Edit') ? `
        <MenubarMenu>
          <MenubarTrigger${disabled ? ' disabled' : ''}>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Undo
              ${showShortcuts ? '<MenubarShortcut>⌘Z</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Redo
              ${showShortcuts ? '<MenubarShortcut>⌘⇧Z</MenubarShortcut>' : ''}
            </MenubarItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>
              Cut
              ${showShortcuts ? '<MenubarShortcut>⌘X</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Copy
              ${showShortcuts ? '<MenubarShortcut>⌘C</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Paste
              ${showShortcuts ? '<MenubarShortcut>⌘V</MenubarShortcut>' : ''}
            </MenubarItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>
              Select All
              ${showShortcuts ? '<MenubarShortcut>⌘A</MenubarShortcut>' : ''}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>` : '';

  // Build View menu
  const viewMenu = menuItems.includes('View') ? `
        <MenubarMenu>
          <MenubarTrigger${disabled ? ' disabled' : ''}>View</MenubarTrigger>
          <MenubarContent>
            ${enableCheckboxes ? `<MenubarCheckboxItem
              checked={viewOptions.showSidebar}
              onCheckedChange={() => handleViewToggle('showSidebar')}${disabled ? '\n              disabled' : ''}
            >
              Show Sidebar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem
              checked={viewOptions.showStatusBar}
              onCheckedChange={() => handleViewToggle('showStatusBar')}${disabled ? '\n              disabled' : ''}
            >
              Show Status Bar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem
              checked={viewOptions.showToolbar}
              onCheckedChange={() => handleViewToggle('showToolbar')}${disabled ? '\n              disabled' : ''}
            >
              Show Toolbar
            </MenubarCheckboxItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}` : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>
              Zoom In
              ${showShortcuts ? '<MenubarShortcut>⌘+</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Zoom Out
              ${showShortcuts ? '<MenubarShortcut>⌘-</MenubarShortcut>' : ''}
            </MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>
              Reset Zoom
              ${showShortcuts ? '<MenubarShortcut>⌘0</MenubarShortcut>' : ''}
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>` : '';

  // Build Tools menu (only for full variant)
  const toolsMenu = menuItems.includes('Tools') ? `
        <MenubarMenu>
          <MenubarTrigger${disabled ? ' disabled' : ''}>Tools</MenubarTrigger>
          <MenubarContent>
            <MenubarItem${disabled ? ' disabled' : ''}>Settings</MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>Preferences</MenubarItem>
            ${showSeparators && enableRadioGroups ? '<MenubarSeparator />' : ''}
            ${enableRadioGroups ? `<MenubarLabel>Theme</MenubarLabel>
            <MenubarRadioGroup value={theme} onValueChange={setTheme}>
              <MenubarRadioItem value="light"${disabled ? ' disabled' : ''}>
                Light
              </MenubarRadioItem>
              <MenubarRadioItem value="dark"${disabled ? ' disabled' : ''}>
                Dark
              </MenubarRadioItem>
              <MenubarRadioItem value="system"${disabled ? ' disabled' : ''}>
                System
              </MenubarRadioItem>
            </MenubarRadioGroup>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarLabel>Layout</MenubarLabel>
            <MenubarRadioGroup value={layout} onValueChange={setLayout}>
              <MenubarRadioItem value="default"${disabled ? ' disabled' : ''}>
                Default
              </MenubarRadioItem>
              <MenubarRadioItem value="compact"${disabled ? ' disabled' : ''}>
                Compact
              </MenubarRadioItem>
              <MenubarRadioItem value="comfortable"${disabled ? ' disabled' : ''}>
                Comfortable
              </MenubarRadioItem>
            </MenubarRadioGroup>
            ${showSeparators ? '<MenubarSeparator />' : ''}` : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>Extensions</MenubarItem>
          </MenubarContent>
        </MenubarMenu>` : '';

  // Build Help menu (only for full variant)
  const helpMenu = menuItems.includes('Help') ? `
        <MenubarMenu>
          <MenubarTrigger${disabled ? ' disabled' : ''}>Help</MenubarTrigger>
          <MenubarContent>
            <MenubarItem${disabled ? ' disabled' : ''}>Documentation</MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>Keyboard Shortcuts</MenubarItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>Report Bug</MenubarItem>
            <MenubarItem${disabled ? ' disabled' : ''}>Contact Support</MenubarItem>
            ${showSeparators ? '<MenubarSeparator />' : ''}
            <MenubarItem${disabled ? ' disabled' : ''}>About</MenubarItem>
          </MenubarContent>
        </MenubarMenu>` : '';

  // Build status display (only for full variant)
  const statusDisplay = variant === 'full' ? `

      <div className="text-xs text-muted-foreground space-y-1">
        <p>Current theme: {theme}</p>
        <p>Current layout: {layout}</p>
        <p>View options: {Object.entries(viewOptions).filter(([_, value]) => value).map(([key]) => key).join(', ') || 'None'}</p>
      </div>` : '';

  // Build the className prop
  const classNameProp = className || sizeClasses !== 'h-10 text-sm [&>button]:px-3 [&>button]:py-1.5 [&>button]:text-sm' 
    ? ` className="${sizeClasses}${className ? ` ${className}` : ''}"` 
    : sizeClasses !== 'h-10 text-sm [&>button]:px-3 [&>button]:py-1.5 [&>button]:text-sm' 
      ? ` className="${sizeClasses}"` 
      : '';

  // Combine everything
  const component = `export function MenubarDemo() {
${stateDeclarations}

  return (
    <div className="space-y-4">
      <Menubar${classNameProp}>${fileMenu}${editMenu}${viewMenu}${toolsMenu}${helpMenu}
      </Menubar>${statusDisplay}
    </div>
  );
}`;

  return `${imports}

${component}`;
};