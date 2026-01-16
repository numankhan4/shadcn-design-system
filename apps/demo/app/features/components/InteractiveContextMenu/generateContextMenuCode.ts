interface GenerateContextMenuCodeProps {
  variant?: string;
  disabled?: boolean;
  triggerWidth?: string;
  triggerHeight?: string;
  contentWidth?: string;
}

export function generateContextMenuCode({
  variant = 'default',
  disabled = false,
  triggerWidth = 'w-[300px]',
  triggerHeight = 'h-[150px]',
  contentWidth = 'w-32'
}: GenerateContextMenuCodeProps = {}): string {
  const imports = `import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@c4/reactui';`;

  const triggerPropsString = disabled ? 'disabled' : '';
  const triggerClassString = `flex ${triggerHeight} ${triggerWidth} items-center justify-center rounded-md border border-dashed text-sm${disabled ? ' opacity-50 cursor-not-allowed' : ' cursor-context-menu'}`;

  let menuContent = '';

  switch (variant) {
    case 'withShortcuts':
      menuContent = `          <ContextMenuItem>
            Back
            <ContextMenuShortcut>⌘[</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem disabled>
            Forward
            <ContextMenuShortcut>⌘]</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem>
            Reload
            <ContextMenuShortcut>⌘R</ContextMenuShortcut>
          </ContextMenuItem>`;
      break;

    case 'withSubmenu':
      menuContent = `          <ContextMenuItem>
            New Tab
            <ContextMenuShortcut>⌘N</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>
                Save Page As...
                <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>Create Shortcut...</ContextMenuItem>
              <ContextMenuItem>Name Window...</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>Developer Tools</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>`;
      break;

    case 'withCheckboxes':
      menuContent = `          <ContextMenuCheckboxItem checked>
            Show Comments
            <ContextMenuShortcut>⌘⇧C</ContextMenuShortcut>
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Show Preview</ContextMenuCheckboxItem>`;
      break;

    case 'withRadioGroup':
      menuContent = `          <ContextMenuRadioGroup value="light">
            <ContextMenuLabel inset>Theme</ContextMenuLabel>
            <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
            <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          </ContextMenuRadioGroup>`;
      break;

    default:
      menuContent = `          <ContextMenuItem>Profile</ContextMenuItem>
          <ContextMenuItem>Billing</ContextMenuItem>
          <ContextMenuItem>Team</ContextMenuItem>
          <ContextMenuItem>Subscription</ContextMenuItem>`;
  }

  const component = `<ContextMenu>
        <ContextMenuTrigger 
          className="${triggerClassString}"
          ${triggerPropsString}
        >
          Right click here
        </ContextMenuTrigger>
        <ContextMenuContent className="${contentWidth}">
${menuContent}
        </ContextMenuContent>
      </ContextMenu>`;

  return `${imports}

export function ContextMenuExample() {
  return (
    <div className="flex justify-center p-8">
      ${component}
    </div>
  );
}`;
}