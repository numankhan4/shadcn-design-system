import { InteractiveDialogProps } from './InteractiveDialog';

export const generateDialogCode = (props: InteractiveDialogProps): string => {
  const {
    variant = 'default',
    size = 'md',
    hasCloseButton = true,
    className = '',
  } = props;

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

  const getDialogContent = () => {
    switch (variant) {
      case 'form':
        return `<DialogContent className="${getSizeClass()}${className ? ` ${className}` : ''}">
  <DialogHeader>
    <DialogTitle>Subscribe to Newsletter</DialogTitle>
    <DialogDescription>
      Enter your details below to get the latest updates.
    </DialogDescription>
  </DialogHeader>
  <div className="grid gap-4 py-4">
    <div className="flex flex-col gap-3">
      <Label htmlFor="email">Email</Label>
      <Input id="email" placeholder="john@example.com" />
    </div>
    <div className="flex items-center space-x-2">
      <Checkbox id="updates" />
      <Label htmlFor="updates">
        Send me occasional email updates
      </Label>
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
</DialogContent>`;

      case 'confirmation':
        return `<DialogContent className="${getSizeClass()}${className ? ` ${className}` : ''}">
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
</DialogContent>`;

      default:
        return `<DialogContent className="${getSizeClass()}${className ? ` ${className}` : ''}">
  <DialogHeader>
    <DialogTitle>Edit Profile</DialogTitle>
    <DialogDescription>
      Make changes to your profile here. Click save when you're done.
    </DialogDescription>
  </DialogHeader>
  <div className="grid gap-4 py-4">
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor="name" className="text-right">
        Name
      </Label>
      <Input
        id="name"
        defaultValue="Pedro Duarte"
        className="col-span-3"
      />
    </div>
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor="username" className="text-right">
        Username
      </Label>
      <Input
        id="username"
        defaultValue="@peduarte"
        className="col-span-3"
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
</DialogContent>`;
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

  const imports = variant === 'form' 
    ? `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
  Input,
  Label,
  Checkbox,
} from '@c4/reactui';`
    : `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
} from '@c4/reactui';`;

  return `${imports}

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button${getTriggerVariant() !== 'default' ? ` variant="${getTriggerVariant()}"` : ''}>
          ${getTriggerText()}
        </Button>
      </DialogTrigger>
      ${getDialogContent()}
    </Dialog>
  );
}`;
};