'use client';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@c4/reactui';
import { Button } from '@c4/reactui';

export interface InteractiveDialogProps {
  variant?: 'default' | 'form' | 'confirmation';
  size?: 'sm' | 'md' | 'lg';
  hasCloseButton?: boolean;
  className?: string;
}

export const InteractiveDialog = ({
  variant = 'default',
  size = 'md',
  hasCloseButton = true,
  className = '',
}: InteractiveDialogProps) => {
  const getSizeClass = () => {
    switch (size) {
      case 'sm':
        return 'sm:max-w-sm';
      case 'lg':
        return 'sm:max-w-lg';
      default:
        return 'sm:max-w-md';
    }
  };

  const renderDialogContent = () => {
    switch (variant) {
      case 'form':
        return (
          <DialogContent className={`${getSizeClass()} ${className}`}>
            <DialogHeader>
              <DialogTitle>Subscribe to Newsletter</DialogTitle>
              <DialogDescription>
                Enter your details below to get the latest updates.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="flex flex-col gap-3">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input 
                  id="email" 
                  placeholder="john@example.com" 
                  className="h-10 px-3 rounded-md border border-input bg-background"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="updates" className="rounded border border-input" />
                <label htmlFor="updates" className="text-sm cursor-pointer">
                  Send me occasional email updates
                </label>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>Subscribe</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        );

      case 'confirmation':
        return (
          <DialogContent className={`${getSizeClass()} ${className}`}>
            <DialogHeader>
              <DialogTitle>Confirm Deletion</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this item? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Delete</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        );

      default:
        return (
          <DialogContent className={`${getSizeClass()} ${className}`}>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="name" className="text-right text-sm font-medium">
                  Name
                </label>
                <input 
                  id="name" 
                  defaultValue="Pedro Duarte" 
                  className="col-span-3 h-10 px-3 rounded-md border border-input bg-background"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <label htmlFor="username" className="text-right text-sm font-medium">
                  Username
                </label>
                <input 
                  id="username" 
                  defaultValue="@peduarte" 
                  className="col-span-3 h-10 px-3 rounded-md border border-input bg-background"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>Save Changes</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        );
    }
  };

  const getTriggerText = () => {
    switch (variant) {
      case 'form':
        return 'Subscribe';
      case 'confirmation':
        return 'Delete Item';
      default:
        return 'Open Dialog';
    }
  };

  const getTriggerVariant = () => {
    switch (variant) {
      case 'confirmation':
        return 'destructive';
      case 'form':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={getTriggerVariant() as any}>
          {getTriggerText()}
        </Button>
      </DialogTrigger>
      {renderDialogContent()}
    </Dialog>
  );
};