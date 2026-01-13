import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { MoonIcon, SunIcon, DatabaseIcon, } from "@c4/shad-icons";

import { Switch } from "@c4/reactui";
import { Label } from "@c4/reactui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@c4/reactui";
import { Separator } from "@c4/reactui";
import { Button } from "@c4/reactui";

const meta: Meta<typeof Switch> = {
  title: "Components/Basic/Switch",
  component: Switch,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A control that allows the user to toggle between checked and not checked states. Built on top of Radix UI Switch primitive."
      }
    }
  },
  argTypes: {
    checked: {
      control: "boolean",
      description: "The controlled checked state of the switch"
    },
    disabled: {
      control: "boolean",
      description: "When true, prevents the user from interacting with the switch"
    },
    onCheckedChange: {
      action: "checked changed",
      description: "Event handler called when the checked state changes"
    }
  }
};

export default meta;
type Story = StoryObj<typeof Switch>;

// ===== Playground =====

export const Default: Story = {
  args: {
    checked: false,
    disabled: false,
  },
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);

    React.useEffect(() => {
      setChecked(args.checked);
    }, [args.checked]);

    return (
      <div className="flex items-center space-x-2">
        <Switch
          id="playground-switch"
          checked={checked}
          onCheckedChange={setChecked}
          disabled={args.disabled}
        />
        <Label htmlFor="playground-switch">Toggle me</Label>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Default switch component. Use the controls to toggle checked and disabled states."
      }
    }
  }
};

// ===== Disabled Switch =====

export const Disabled: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch id="disabled-off" disabled />
          <Label htmlFor="disabled-off">Disabled (Off)</Label>
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="disabled-on" disabled defaultChecked />
          <Label htmlFor="disabled-on">Disabled (On)</Label>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch in disabled state. Users cannot interact with disabled switches."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function DisabledSwitchDemo() {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="disabled-off" disabled />
        <Label htmlFor="disabled-off">Disabled (Off)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="disabled-on" disabled defaultChecked />
        <Label htmlFor="disabled-on">Disabled (On)</Label>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// ===== Switch Sizes =====

export const Sizes: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <Switch id="small" className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-3" />
          <Label htmlFor="small">Small switch</Label>
        </div>
        <div className="flex items-center space-x-3">
          <Switch id="medium" />
          <Label htmlFor="medium">Medium switch (default)</Label>
        </div>
        <div className="flex items-center space-x-3">
          <Switch id="large" className="h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-5.5" />
          <Label htmlFor="large">Large switch</Label>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch component in different sizes using custom className. Adjust dimensions and thumb positioning as needed."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchSizesDemo() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Switch 
          id="small" 
          className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-3" 
        />
        <Label htmlFor="small">Small switch</Label>
      </div>
      <div className="flex items-center space-x-3">
        <Switch id="medium" />
        <Label htmlFor="medium">Medium switch (default)</Label>
      </div>
      <div className="flex items-center space-x-3">
        <Switch 
          id="large" 
          className="h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-5.5" 
        />
        <Label htmlFor="large">Large switch</Label>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// ===== Switch Colors =====

export const SwitchColors: Story = {
  render: () => {
    return (
      <div className='flex items-center gap-3'>
        <Switch
          className='data-[state=checked]:!bg-destructive focus-visible:!border-destructive focus-visible:!ring-destructive/20 dark:focus-visible:!ring-destructive/40'
          aria-label='Destructive Switch'
          defaultChecked
        />
        <Switch
          className='data-[state=checked]:!bg-green-600 dark:data-[state=checked]:!bg-green-400 focus-visible:!border-green-600 dark:focus-visible:!border-green-400 focus-visible:!ring-green-600/20 dark:focus-visible:!ring-green-400/40'
          aria-label='Success Switch'
          defaultChecked
        />
        <Switch
          className='data-[state=checked]:!bg-sky-600 dark:data-[state=checked]:!bg-sky-400 focus-visible:!border-sky-600 dark:focus-visible:!border-sky-400 focus-visible:!ring-sky-600/20 dark:focus-visible:!ring-sky-400/40'
          aria-label='Info Switch'
          defaultChecked
        />
        <Switch
          className='data-[state=checked]:!bg-amber-600 dark:data-[state=checked]:!bg-amber-400 focus-visible:!border-amber-600 dark:focus-visible:!border-amber-400 focus-visible:!ring-amber-600/20 dark:focus-visible:!ring-amber-400/40'
          aria-label='Warning Switch'
          defaultChecked
        />
        <Switch
          className='data-[state=checked]:!bg-opacity-secondary-20 data-[state=checked]:[&_span]:!bg-muted-foreground data-[state=unchecked]:[&_span]:!bg-muted-foreground'
          aria-label='Secondary Switch'
          defaultChecked
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch components with different color variants: destructive (red), success (green), info (blue), warning (amber), and secondary (gray)."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchColorsDemo() {
  return (
    <div className='flex items-center gap-3'>
      <Switch
        className='focus-visible:!border-destructive focus-visible:!ring-destructive/20 data-[state=checked]:!bg-destructive dark:focus-visible:!ring-destructive/40'
        aria-label='Destructive Switch'
        defaultChecked
      />
      <Switch
        className='focus-visible:!border-green-600 dark:focus-visible:!border-green-400 focus-visible:!ring-green-600/20 data-[state=checked]:!bg-green-600 dark:focus-visible:!ring-green-400/40 dark:data-[state=checked]:!bg-green-400'
        aria-label='Success Switch'
        defaultChecked
      />
      <Switch
        className='focus-visible:!border-sky-600 dark:focus-visible:!border-sky-400 focus-visible:!ring-sky-600/20 data-[state=checked]:!bg-sky-600 dark:focus-visible:!ring-sky-400/40 dark:data-[state=checked]:!bg-sky-400'
        aria-label='Info Switch'
        defaultChecked
      />
      <Switch
        className='focus-visible:!border-amber-600 dark:focus-visible:!border-amber-400 focus-visible:!ring-amber-600/20 data-[state=checked]:!bg-amber-600 dark:focus-visible:!ring-amber-400/40 dark:data-[state=checked]:!bg-amber-400'
        aria-label='Warning Switch'
        defaultChecked
      />
      <Switch
          className='data-[state=checked]:!bg-opacity-secondary-20 data-[state=checked]:[&_span]:!bg-muted-foreground data-[state=unchecked]:[&_span]:!bg-gray-600'
          aria-label='Secondary Switch'
          defaultChecked
        />
    </div>
  );
}`
      }
    }
  }
};

// ===== Square Switch =====

export const Square: Story = {
  render: () => {
    return <Switch aria-label="Square switch" className="rounded-sm [&_span]:rounded-sm" />;
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with square corners using custom border radius."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchSquareDemo() {
  return <Switch aria-label="Square switch" className="rounded-sm [&_span]:rounded-sm" />;
}`
      }
    }
  }
};

// ===== Switch with Description =====

export const WithDescription: Story = {
  render: () => {
    const [autoSave, setAutoSave] = React.useState(true);

    return (
      <div className="flex items-start space-x-4 w-96">
        <Switch id="auto-save" checked={autoSave} onCheckedChange={setAutoSave} className="mt-1" />
        <div className="flex-1 space-y-1">
          <Label htmlFor="auto-save" className="text-base font-medium cursor-pointer">
            Auto-save changes
          </Label>
          <p className="text-sm text-muted-foreground">
            Automatically save your work every 5 minutes to prevent data loss. This can be disabled if you prefer manual saves.
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with a detailed description. Useful for features that need more explanation."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchWithDescriptionDemo() {
  const [autoSave, setAutoSave] = React.useState(true);

  return (
    <div className="flex items-start space-x-4 w-96">
      <Switch id="auto-save" checked={autoSave} onCheckedChange={setAutoSave} className="mt-1" />
      <div className="flex-1 space-y-1">
        <Label htmlFor="auto-save" className="text-base font-medium cursor-pointer">
          Auto-save changes
        </Label>
        <p className="text-sm text-muted-foreground">
          Automatically save your work every 5 minutes to prevent data loss. This can be disabled if you prefer manual saves.
        </p>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// ===== Switch within Form in Card =====
export const WithFormInCard: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      marketingEmails: false,
      securityEmails: true,
      socialEmails: false,
      pushNotifications: true,
      smsNotifications: true
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Form submitted:", formData);
      alert(JSON.stringify(formData, null, 2));
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Manage how you receive notifications and updates.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {/* Email Notifications Section */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium">Email Notifications</h4>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="marketing" className="flex flex-col space-y-1 items-start">
                  <span>Marketing emails</span>
                  <span className="font-normal text-xs text-muted-foreground">
                    Receive emails about new products and features.
                  </span>
                </Label>
                <Switch
                  id="marketing"
                  checked={formData.marketingEmails}
                  onCheckedChange={(checked: boolean) => 
                    setFormData({ ...formData, marketingEmails: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <Label htmlFor="security" className="flex flex-col space-y-1 items-start">
                  <span>Security emails</span>
                  <span className="font-normal text-xs text-muted-foreground">
                    Receive emails about your account security.
                  </span>
                </Label>
                <Switch
                  id="security"
                  checked={formData.securityEmails}
                  onCheckedChange={(checked: boolean) => 
                    setFormData({ ...formData, securityEmails: checked })
                  }
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <Label htmlFor="social" className="flex flex-col space-y-1 items-start">
                  <span>Social emails</span>
                  <span className="font-normal text-xs text-muted-foreground">
                    Receive emails for friend requests and mentions.
                  </span>
                </Label>
                <Switch
                  id="social"
                  checked={formData.socialEmails}
                  onCheckedChange={(checked: boolean) => 
                    setFormData({ ...formData, socialEmails: checked })
                  }
                />
              </div>
            </div>
          </CardContent>
          
          <CardFooter>
            <Button
              type="submit"
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors mt-3"
            >
              Save preferences
            </Button>
          </CardFooter>
        </form>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "A complete notification preferences form within a Card component. Demonstrates Switch components in a real-world settings panel with multiple categories of notifications."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SwitchFormCardDemo() {
  const [formData, setFormData] = React.useState({
    marketingEmails: false,
    securityEmails: true,
    socialEmails: false,
    pushNotifications: true,
    smsNotifications: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>
          Manage how you receive notifications and updates.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {/* Email Notifications Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Email Notifications</h4>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="marketing" className="flex flex-col space-y-1">
                <span>Marketing emails</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Receive emails about new products and features.
                </span>
              </Label>
              <Switch
                id="marketing"
                checked={formData.marketingEmails}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, marketingEmails: checked })
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <Label htmlFor="security" className="flex flex-col space-y-1">
                <span>Security emails</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Receive emails about your account security.
                </span>
              </Label>
              <Switch
                id="security"
                checked={formData.securityEmails}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, securityEmails: checked })
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <Label htmlFor="social" className="flex flex-col space-y-1">
                <span>Social emails</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Receive emails for friend requests and mentions.
                </span>
              </Label>
              <Switch
                id="social"
                checked={formData.socialEmails}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, socialEmails: checked })
                }
              />
            </div>
          </div>

          {/* Other Notifications Section */}
          <div className="space-y-4 pt-4">
            <h4 className="text-sm font-medium">Other Notifications</h4>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="push" className="flex flex-col space-y-1">
                <span>Push notifications</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Receive push notifications on your device.
                </span>
              </Label>
              <Switch
                id="push"
                checked={formData.pushNotifications}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, pushNotifications: checked })
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <Label htmlFor="sms" className="flex flex-col space-y-1">
                <span>SMS notifications</span>
                <span className="font-normal text-xs text-muted-foreground">
                  Receive notifications via text message.
                </span>
              </Label>
              <Switch
                id="sms"
                checked={formData.smsNotifications}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, smsNotifications: checked })
                }
              />
            </div>
          </div>
        </CardContent>
        
        <CardFooter>
          <button
            type="submit"
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Save preferences
          </button>
        </CardFooter>
      </form>
    </Card>
  );
}`
      }
    }
  }
};

// ===== Switch with Icon Labels =====

export const WithIconLabels: Story = {
  render: () => {
    const [darkMode, setDarkMode] = React.useState(false);

    return (
      <div className="flex items-center space-x-4 p-4 rounded-lg border">
        <span className="text-sm font-medium">☀️ Light</span>
        <Switch
          id="theme-toggle"
          checked={darkMode}
          onCheckedChange={setDarkMode}
          aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
        />
        <span className="text-sm font-medium">🌙 Dark</span>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with icon labels on both sides to indicate the toggle states."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchWithIconLabelsDemo() {
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <div className="flex items-center space-x-4 p-4 rounded-lg border">
      <span className="text-sm font-medium">☀️ Light</span>
      <Switch
        id="theme-toggle"
        checked={darkMode}
        onCheckedChange={setDarkMode}
        aria-label={\`Switch to \${darkMode ? 'light' : 'dark'} mode\`}
      />
      <span className="text-sm font-medium">🌙 Dark</span>
    </div>
  );
}`
      }
    }
  }
};

// ===== Cloud Service Switches =====

export const CloudServices: Story = {
  render: () => {
    const [services, setServices] = React.useState({
      dropbox: false,
      googleDrive: true,
      github: false
    });

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Cloud Storage</CardTitle>
          <CardDescription>Connect your cloud storage services</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-100 dark:bg-blue-900">
                <span className="text-lg">📦</span>
              </div>
              <div>
                <Label htmlFor="dropbox" className="text-sm font-medium">
                  Dropbox Backup
                </Label>
                <p className="text-xs text-muted-foreground">
                  Backup every file from your project.
                </p>
              </div>
            </div>
            <Switch
              id="dropbox"
              checked={services.dropbox}
              onCheckedChange={(checked) => setServices({ ...services, dropbox: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-red-100 dark:bg-red-900">
                <span className="text-lg">☁️</span>
              </div>
              <div>
                <Label htmlFor="google-drive" className="text-sm font-medium">
                  Google Cloud Backup
                </Label>
                <p className="text-xs text-muted-foreground">
                  Backup every picture, video and PDFs.
                </p>
              </div>
            </div>
            <Switch
              id="google-drive"
              checked={services.googleDrive}
              onCheckedChange={(checked) => setServices({ ...services, googleDrive: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 dark:bg-gray-900">
                <span className="text-lg">💻</span>
              </div>
              <div>
                <Label htmlFor="github" className="text-sm font-medium">
                  Connect with GitHub
                </Label>
                <p className="text-xs text-muted-foreground">
                  Access your projects direct from GitHub.
                </p>
              </div>
            </div>
            <Switch
              id="github"
              checked={services.github}
              onCheckedChange={(checked) => setServices({ ...services, github: checked })}
            />
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switches for cloud storage services with icons and descriptions. Great for integration settings."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CloudServicesSwitchDemo() {
  const [services, setServices] = React.useState({
    dropbox: false,
    googleDrive: true,
    github: false
  });

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Cloud Storage</CardTitle>
        <CardDescription>Connect your cloud storage services</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-100 dark:bg-blue-900">
              <span className="text-lg">📦</span>
            </div>
            <div>
              <Label htmlFor="dropbox" className="text-sm font-medium">
                Dropbox Backup
              </Label>
              <p className="text-xs text-muted-foreground">
                Backup every file from your project.
              </p>
            </div>
          </div>
          <Switch
            id="dropbox"
            checked={services.dropbox}
            onCheckedChange={(checked) => setServices({ ...services, dropbox: checked })}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-red-100 dark:bg-red-900">
              <span className="text-lg">☁️</span>
            </div>
            <div>
              <Label htmlFor="google-drive" className="text-sm font-medium">
                Google Cloud Backup
              </Label>
              <p className="text-xs text-muted-foreground">
                Backup every picture, video and PDFs.
              </p>
            </div>
          </div>
          <Switch
            id="google-drive"
            checked={services.googleDrive}
            onCheckedChange={(checked) => setServices({ ...services, googleDrive: checked })}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg border">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 dark:bg-gray-900">
              <span className="text-lg">💻</span>
            </div>
            <div>
              <Label htmlFor="github" className="text-sm font-medium">
                Connect with GitHub
              </Label>
              <p className="text-xs text-muted-foreground">
                Access your projects direct from GitHub.
              </p>
            </div>
          </div>
          <Switch
            id="github"
            checked={services.github}
            onCheckedChange={(checked) => setServices({ ...services, github: checked })}
          />
        </div>
      </CardContent>
    </Card>
  );
}`
      }
    }
  }
};

// ===== Toggle Label Switch =====

export const ToggleLabel: Story = {
  render: () => {
    const [checked, setChecked] = React.useState<boolean>(true);

    return (
      <div className="inline-flex items-center gap-2">
        <Switch id="toggle-label" checked={checked} onCheckedChange={setChecked} aria-label="Toggle switch label" />
        <Label htmlFor="toggle-label" className="text-sm font-medium">
          {checked ? "Yes" : "No"}
        </Label>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with a dynamic label that changes based on the checked state."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchToggleLabelDemo() {
  const [checked, setChecked] = useState<boolean>(true);

  return (
    <div className="inline-flex items-center gap-2">
      <Switch id="toggle-label" checked={checked} onCheckedChange={setChecked} aria-label="Toggle switch label" />
      <Label htmlFor="toggle-label" className="text-sm font-medium">
        {checked ? "Yes" : "No"}
      </Label>
    </div>
  );
}`
      }
    }
  }
};

// ===== Icon Label Switch =====

export const IconLabel: Story = {
  render: () => {
    const [checked, setChecked] = React.useState<boolean>(true);

    return (
      <div className="inline-flex items-center gap-2">
        <Switch id="icon-label" checked={checked} onCheckedChange={setChecked} aria-label="Toggle switch" />
        <Label htmlFor="icon-label">
          <span className="sr-only">Toggle switch</span>
          {checked ? (
            <MoonIcon className="size-4" aria-hidden="true" />
          ) : (
            <SunIcon className="size-4" aria-hidden="true" />
          )}
        </Label>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with an icon label that changes based on the checked state."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useState } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchIconLabelDemo() {
  const [checked, setChecked] = useState<boolean>(true);

  return (
    <div className="inline-flex items-center gap-2">
      <Switch id="icon-label" checked={checked} onCheckedChange={setChecked} aria-label="Toggle switch" />
      <Label htmlFor="icon-label">
        <span className="sr-only">Toggle switch</span>
        {checked ? (
          <MoonIcon className="size-4" aria-hidden="true" />
        ) : (
          <SunIcon className="size-4" aria-hidden="true" />
        )}
      </Label>
    </div>
  );
}`
      }
    }
  }
};

// ===== Card with Google Cloud =====

export const CardGoogleCloud: Story = {
  render: () => {
    const id = React.useId();

    return (
      <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
        <Switch
          id={id}
          className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
          aria-describedby={`${id}-description`}
        />
        <div className="flex grow gap-3">
          <img
            src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
            alt="Google Icon"
            className="size-5"
          />
          <div className="grid grow gap-2">
            <Label htmlFor={id}>Google Cloud Backup</Label>
            <p id={`${id}-description`} className="text-muted-foreground text-xs">
              Backup every picture, video and PDFs.
            </p>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Card layout with Google Cloud branding for cloud backup."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchCardGoogleDemo() {
  const id = useId();

  return (
    <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
      <Switch
        id={id}
        className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
        aria-describedby={\`\${id}-description\`}
      />
      <div className="flex grow gap-3">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
          alt="Google Icon"
          className="size-5"
        />
        <div className="grid grow gap-2">
          <Label htmlFor={id}>Google Cloud Backup</Label>
          <p id={\`\${id}-description\`} className="text-muted-foreground text-xs">
            Backup every picture, video and PDFs.
          </p>
        </div>
      </div>
    </div>
  );
}`
      }
    }
  }
};

