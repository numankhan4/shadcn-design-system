import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../../components/ui/alert-dialog";
import { Button } from "../../../components/ui/Button";

interface AlertDialogPlaygroundProps {
  title: string;
  description: string;
  triggerText: string;
  actionText: string;
  cancelText: string;
  actionVariant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  cancelVariant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  disabled: boolean;
  showCancel: boolean;
  showDescription: boolean;
}

const meta: Meta<AlertDialogPlaygroundProps> = {
  title: 'Components/Basic/Alert Dialog',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A modal dialog that interrupts the user with important content and expects a response. Built on Radix UI AlertDialog with focus trapping, keyboard navigation, and full accessibility support.'
      }
    },

    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, 
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'The dialog title announced to screen readers',
      name: 'Title',
    },
    description: {
      control: 'text',
      description: 'Additional context about the action and its consequences',
      name: 'Description',
    },
    triggerText: {
      control: 'text',
      description: 'Text for the trigger button',
      name: 'Trigger Text',
    },
    actionText: {
      control: 'text',
      description: 'Text for the action (confirm) button',
      name: 'Action Text',
    },
    cancelText: {
      control: 'text',
      description: 'Text for the cancel button',
      name: 'Cancel Text',
    },
    actionVariant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual variant for the action button',
      name: 'Action Variant',
    },
    cancelVariant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual variant for the cancel button',
      name: 'Cancel Variant',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the action button is disabled',
      name: 'Action Disabled',
    },
    showCancel: {
      control: 'boolean',
      description: 'Whether to show the cancel button',
      name: 'Show Cancel',
    },
    showDescription: {
      control: 'boolean',
      description: 'Whether to show the description',
      name: 'Show Description',
    },
  },
  args: {
    title: 'Are you absolutely sure?',
    description: 'This action cannot be undone. This will permanently delete your account and remove your data from our servers.',
    triggerText: 'Open Dialog',
    actionText: 'Continue',
    cancelText: 'Cancel',
    actionVariant: 'default',
    cancelVariant: 'outline',
    disabled: false,
    showCancel: true,
    showDescription: true,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    return (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">{args.triggerText}</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{args.title}</AlertDialogTitle>
            {args.showDescription && (
              <AlertDialogDescription>
                {args.description}
              </AlertDialogDescription>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            {args.showCancel && (
              <AlertDialogCancel className={`${args.cancelVariant === 'default' ? 'bg-primary-900 text-primary-foreground hover:bg-primary-800' : 
                args.cancelVariant === 'destructive' ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' :
                args.cancelVariant === 'secondary' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' :
                args.cancelVariant === 'ghost' ? 'hover:bg-accent hover:text-accent-foreground' :
                args.cancelVariant === 'link' ? 'text-primary underline-offset-4 hover:underline' : ''}`}>
                {args.cancelText}
              </AlertDialogCancel>
            )}
            <AlertDialogAction 
              disabled={args.disabled}
              className={`${args.actionVariant === 'destructive' ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' :
                args.actionVariant === 'outline' ? 'border border-input bg-background hover:bg-accent hover:text-accent-foreground' :
                args.actionVariant === 'secondary' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' :
                args.actionVariant === 'ghost' ? 'hover:bg-accent hover:text-accent-foreground' :
                args.actionVariant === 'link' ? 'text-primary underline-offset-4 hover:underline' : ''}`}
            >
              {args.actionText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
};

export const Default: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Show Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your account
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default alert dialog pattern for general confirmations.'
      }
    }
  }
};

export const Destructive: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete Account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Account</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account and all associated data. 
            This action cannot be undone and you will lose all your saved information.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete Account
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story: 'For destructive actions like deletion. Uses destructive button variant to signal danger.'
      }
    }
  }
};


export const AsyncOperation: Story = {
  render: () => {
    const [isLoading, setIsLoading] = useState(false);
    
    const handleConfirm = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
    };

    return (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Save Changes</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Save Changes</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to save these changes? This will update your profile information.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={isLoading} onClick={handleConfirm}>
              {isLoading ? 'Saving...' : 'Save Changes'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Dialog with async operation handling. Shows loading state and disables buttons during operation.'
      }
    }
  }
};


export const CustomButtons: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="secondary">Custom Actions</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Choose an Option</AlertDialogTitle>
          <AlertDialogDescription>
            Select how you want to proceed with this operation.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
            Not Now
          </AlertDialogCancel>
          <AlertDialogAction className="bg-green-600 text-white hover:bg-green-700">
            Proceed
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Dialog with custom styled action buttons using different variants and colors.'
      }
    }
  }
};


export const NoDescription: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Simple Confirmation</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Action</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Confirm</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Minimal alert dialog with just a title and action buttons.'
      }
    }
  }
};


export const LongContent: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Terms and Conditions</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="max-h-[80vh] overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle>Terms and Conditions</AlertDialogTitle>
          <AlertDialogDescription className="max-h-40 overflow-y-auto text-left">
            <div className="space-y-4">
              <p>By using our service, you agree to the following terms:</p>
              <p>1. You must be at least 18 years old to use this service.</p>
              <p>2. You are responsible for maintaining the confidentiality of your account.</p>
              <p>3. You agree not to use the service for any unlawful purposes.</p>
              <p>4. We reserve the right to terminate accounts that violate our terms.</p>
              <p>5. Our service is provided "as is" without any warranties.</p>
              <p>6. We may update these terms at any time without prior notice.</p>
              <p>7. Your use of the service constitutes acceptance of these terms.</p>
              <p>8. Any disputes will be resolved through binding arbitration.</p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Decline</AlertDialogCancel>
          <AlertDialogAction>Accept Terms</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Dialog with longer content that becomes scrollable when needed.'
      }
    }
  }
};


export const ButtonVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="default">Default Action</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Default Action</AlertDialogTitle>
            <AlertDialogDescription>
              This demonstrates the default button variant for actions.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Destructive Action</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Destructive Action</AlertDialogTitle>
            <AlertDialogDescription>
              This demonstrates the destructive button variant for dangerous actions.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Outline Action</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Outline Action</AlertDialogTitle>
            <AlertDialogDescription>
              This demonstrates the outline button variant.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="border border-input bg-background hover:bg-accent hover:text-accent-foreground">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="secondary">Secondary Action</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Secondary Action</AlertDialogTitle>
            <AlertDialogDescription>
              This demonstrates the secondary button variant.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of different button variants available for alert dialog actions.'
      }
    }
  }
};


export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={() => setOpen(true)}>Open Dialog</Button>
          <Button variant="outline" onClick={() => setOpen(false)}>Close Dialog</Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Dialog is currently: {open ? 'Open' : 'Closed'}
        </p>
        
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Controlled Dialog</AlertDialogTitle>
              <AlertDialogDescription>
                This dialog's open state is controlled programmatically.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Confirm</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of a controlled alert dialog where the open state is managed programmatically.'
      }
    }
  }
};
 