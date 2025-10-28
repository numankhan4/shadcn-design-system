import React from 'react';
import { 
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
  PlusCircle, 
  MoreHorizontal 
} from 'lucide-react';

interface InteractiveDropdownMenuProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveDropdownMenu({
  propValues = {},
  childrenText = ''
}: InteractiveDropdownMenuProps) {
  const variant = propValues.variant || 'default';
  const disabled = propValues.disabled || false;
  const align = propValues.align || 'center';
  const side = propValues.side || 'bottom';

  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            disabled={disabled}
          >
            Open Menu
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          className="w-56" 
          align={align}
          side={side}
        >
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          {variant === 'default' && (
            <>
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
              </DropdownMenuItem>
            </>
          )}

          {variant === 'withShortcuts' && (
            <>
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
              </DropdownMenuItem>
            </>
          )}

          {variant === 'withSubmenus' && (
            <>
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
              </DropdownMenuGroup>
            </>
          )}

          {variant === 'withRadio' && (
            <>
              <DropdownMenuLabel inset>Status</DropdownMenuLabel>
              <DropdownMenuRadioGroup value="warning">
                <DropdownMenuRadioItem value="info">Info</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="warning">Warning</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="error">Error</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </>
          )}

          {variant === 'withCheckboxes' && (
            <>
              <DropdownMenuCheckboxItem checked>
                Autosave
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Show Comments</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Show Toolbar</DropdownMenuCheckboxItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}