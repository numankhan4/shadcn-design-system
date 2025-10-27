interface GenerateDropdownMenuCodeProps {
  variant?: 'default' | 'withShortcuts' | 'withSubmenus' | 'withRadio' | 'withCheckboxes';
  disabled?: boolean;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
}

export function generateDropdownMenuCode({
  variant = 'default',
  disabled = false,
  align = 'center',
  side = 'bottom'
}: GenerateDropdownMenuCodeProps = {}): string {
  const imports = `import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  Button
} from '@c4/reactui';
import { 
  Search, 
  Plus, 
  UserPlus, 
  Mail, 
  PlusCircle 
} from 'lucide-react';`;

  // Build props for DropdownMenuContent
  const contentProps: string[] = ['className="w-56"'];
  
  if (align !== 'center') {
    contentProps.push(`align="${align}"`);
  }
  
  if (side !== 'bottom') {
    contentProps.push(`side="${side}"`);
  }

  const contentPropsString = contentProps.join('\n            ');

  // Build trigger props
  const triggerProps: string[] = ['variant="outline"'];
  
  if (disabled) {
    triggerProps.push('disabled={true}');
  }

  const triggerPropsString = triggerProps.join('\n            ');

  let menuContent = '';

  switch (variant) {
    case 'withShortcuts':
      menuContent = `          <DropdownMenuLabel>Controls</DropdownMenuLabel>
          <DropdownMenuItem>
            Back
            <DropdownMenuShortcut>⌘[</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            Forward
            <DropdownMenuShortcut>⌘]</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Reload
            <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
          </DropdownMenuItem>`;
      break;

    case 'withSubmenus':
      menuContent = `          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Search className="mr-2 h-4 w-4" />
            <span>Search</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Plus className="mr-2 h-4 w-4" />
              <span>New Team</span>
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <UserPlus className="mr-2 h-4 w-4" />
                <span>Invite users</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    <span>Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    <span>More...</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>`;
      break;

    case 'withRadio':
      menuContent = `          <DropdownMenuLabel inset>Status</DropdownMenuLabel>
          <DropdownMenuRadioGroup value="warning">
            <DropdownMenuRadioItem value="info">Info</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="warning">Warning</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="error">Error</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>`;
      break;

    case 'withCheckboxes':
      menuContent = `          <DropdownMenuLabel>Preferences</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem checked>
            Autosave
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Show Comments</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Show Toolbar</DropdownMenuCheckboxItem>`;
      break;

    default:
      menuContent = `          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Search className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Team</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <span>Subscription</span>
          </DropdownMenuItem>`;
  }

  const component = `<DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            ${triggerPropsString}
          >
            Open Menu
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          ${contentPropsString}
        >
${menuContent}
        </DropdownMenuContent>
      </DropdownMenu>`;

  return `${imports}

export function DropdownMenuExample() {
  return (
    <div className="flex justify-center">
      ${component}
    </div>
  );
}`;
}