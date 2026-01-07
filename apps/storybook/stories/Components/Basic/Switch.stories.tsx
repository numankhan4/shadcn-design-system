import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { MoonIcon, SunIcon, DatabaseIcon, } from "@c4/shad-icons";

import { Switch } from "@c4/reactui/components/ui/switch";
import { Label } from "@c4/reactui/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@c4/reactui/components/ui/card";
import { Separator } from "@c4/reactui/components/ui/separator";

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

export const Playground: Story = {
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
        story: "Interactive playground to test switch with different props. Use the controls to change the switch state and behavior."
      }
    }
  }
};

// ===== Basic Switch =====

export const Default: Story = {
  render: () => {
    return (
      <div className="flex items-center space-x-2">
        <Switch id="airplane-mode" />
        <Label htmlFor="airplane-mode">Airplane Mode</Label>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Basic switch with label. Click to toggle between checked and unchecked states."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchDemo() {
  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" />
      <Label htmlFor="airplane-mode">Airplane Mode</Label>
    </div>
  );
}`
      }
    }
  }
};

// ===== Controlled Switch =====

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);

    return (
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch id="controlled" checked={checked} onCheckedChange={setChecked} />
          <Label htmlFor="controlled">Marketing emails</Label>
        </div>
        <p className="text-sm text-muted-foreground">
          Status: {checked ? "Enabled" : "Disabled"}
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Controlled switch using React state. The component's checked state is managed externally."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function ControlledSwitchDemo() {
  const [checked, setChecked] = React.useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="controlled" checked={checked} onCheckedChange={setChecked} />
        <Label htmlFor="controlled">Marketing emails</Label>
      </div>
      <p className="text-sm text-muted-foreground">
        Status: {checked ? "Enabled" : "Disabled"}
      </p>
    </div>
  );
}`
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

// ===== Switch with Form =====

export const WithForm: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      marketingEmails: false,
      securityEmails: true,
      socialEmails: false
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Form submitted:", formData);
      alert(JSON.stringify(formData, null, 2));
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6 w-80">
        <div className="space-y-4">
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
              onCheckedChange={(checked) => setFormData({ ...formData, marketingEmails: checked })}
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
              onCheckedChange={(checked) => setFormData({ ...formData, securityEmails: checked })}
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
              onCheckedChange={(checked) => setFormData({ ...formData, socialEmails: checked })}
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          Save preferences
        </button>
      </form>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch integrated in a form with multiple notification preferences. Each switch controls a different email setting."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function SwitchFormDemo() {
  const [formData, setFormData] = React.useState({
    marketingEmails: false,
    securityEmails: true,
    socialEmails: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-80">
      <div className="space-y-4">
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
            onCheckedChange={(checked) => setFormData({ ...formData, marketingEmails: checked })}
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
            onCheckedChange={(checked) => setFormData({ ...formData, securityEmails: checked })}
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
            onCheckedChange={(checked) => setFormData({ ...formData, socialEmails: checked })}
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
      >
        Save preferences
      </button>
    </form>
  );
}`
      }
    }
  }
};

// ===== Switch with Card =====

export const WithCard: Story = {
  render: () => {
    const [notifications, setNotifications] = React.useState({
      push: true,
      email: false,
      sms: true
    });

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Manage how you receive notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push-notifications">Push Notifications</Label>
              <p className="text-xs text-muted-foreground">
                Receive push notifications on your device.
              </p>
            </div>
            <Switch
              id="push-notifications"
              checked={notifications.push}
              onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <p className="text-xs text-muted-foreground">
                Receive notifications via email.
              </p>
            </div>
            <Switch
              id="email-notifications"
              checked={notifications.email}
              onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-notifications">SMS Notifications</Label>
              <p className="text-xs text-muted-foreground">
                Receive notifications via text message.
              </p>
            </div>
            <Switch
              id="sms-notifications"
              checked={notifications.sms}
              onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked })}
            />
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch components used within a Card to create a settings panel. Perfect for notification preferences or feature toggles."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function SwitchCardDemo() {
  const [notifications, setNotifications] = React.useState({
    push: true,
    email: false,
    sms: true
  });

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Manage how you receive notifications.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="push-notifications">Push Notifications</Label>
            <p className="text-xs text-muted-foreground">
              Receive push notifications on your device.
            </p>
          </div>
          <Switch
            id="push-notifications"
            checked={notifications.push}
            onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="email-notifications">Email Notifications</Label>
            <p className="text-xs text-muted-foreground">
              Receive notifications via email.
            </p>
          </div>
          <Switch
            id="email-notifications"
            checked={notifications.email}
            onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="sms-notifications">SMS Notifications</Label>
            <p className="text-xs text-muted-foreground">
              Receive notifications via text message.
            </p>
          </div>
          <Switch
            id="sms-notifications"
            checked={notifications.sms}
            onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked })}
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

// ===== Multiple Switches =====

export const MultipleSwitches: Story = {
  render: () => {
    const [settings, setSettings] = React.useState({
      wifi: true,
      bluetooth: false,
      airplane: false,
      locationServices: true,
      doNotDisturb: false
    });

    return (
      <div className="w-80 space-y-3">
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="wifi">Wi-Fi</Label>
          <Switch
            id="wifi"
            checked={settings.wifi}
            onCheckedChange={(checked) => setSettings({ ...settings, wifi: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="bluetooth">Bluetooth</Label>
          <Switch
            id="bluetooth"
            checked={settings.bluetooth}
            onCheckedChange={(checked) => setSettings({ ...settings, bluetooth: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="airplane">Airplane Mode</Label>
          <Switch
            id="airplane"
            checked={settings.airplane}
            onCheckedChange={(checked) => setSettings({ ...settings, airplane: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="location">Location Services</Label>
          <Switch
            id="location"
            checked={settings.locationServices}
            onCheckedChange={(checked) => setSettings({ ...settings, locationServices: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between py-2">
          <Label htmlFor="dnd">Do Not Disturb</Label>
          <Switch
            id="dnd"
            checked={settings.doNotDisturb}
            onCheckedChange={(checked) => setSettings({ ...settings, doNotDisturb: checked })}
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Multiple switches for different settings. Common pattern for settings panels similar to iOS or Android device settings."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function MultipleSwitchesDemo() {
  const [settings, setSettings] = React.useState({
    wifi: true,
    bluetooth: false,
    airplane: false,
    locationServices: true,
    doNotDisturb: false
  });

  return (
    <div className="w-80 space-y-3">
      <div className="flex items-center justify-between py-2">
        <Label htmlFor="wifi">Wi-Fi</Label>
        <Switch
          id="wifi"
          checked={settings.wifi}
          onCheckedChange={(checked) => setSettings({ ...settings, wifi: checked })}
        />
      </div>
      <Separator />
      <div className="flex items-center justify-between py-2">
        <Label htmlFor="bluetooth">Bluetooth</Label>
        <Switch
          id="bluetooth"
          checked={settings.bluetooth}
          onCheckedChange={(checked) => setSettings({ ...settings, bluetooth: checked })}
        />
      </div>
      <Separator />
      <div className="flex items-center justify-between py-2">
        <Label htmlFor="airplane">Airplane Mode</Label>
        <Switch
          id="airplane"
          checked={settings.airplane}
          onCheckedChange={(checked) => setSettings({ ...settings, airplane: checked })}
        />
      </div>
      <Separator />
      <div className="flex items-center justify-between py-2">
        <Label htmlFor="location">Location Services</Label>
        <Switch
          id="location"
          checked={settings.locationServices}
          onCheckedChange={(checked) => setSettings({ ...settings, locationServices: checked })}
        />
      </div>
      <Separator />
      <div className="flex items-center justify-between py-2">
        <Label htmlFor="dnd">Do Not Disturb</Label>
        <Switch
          id="dnd"
          checked={settings.doNotDisturb}
          onCheckedChange={(checked) => setSettings({ ...settings, doNotDisturb: checked })}
        />
      </div>
    </div>
  );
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

// ===== Switch Sizes =====

export const Sizes: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <Switch id="small" className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-[0.75rem]" />
          <Label htmlFor="small">Small switch</Label>
        </div>
        <div className="flex items-center space-x-3">
          <Switch id="medium" />
          <Label htmlFor="medium">Medium switch (default)</Label>
        </div>
        <div className="flex items-center space-x-3">
          <Switch id="large" className="h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-[1.375rem]" />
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
          className="h-4 w-7 [&>span]:h-3 [&>span]:w-3 [&>span]:data-[state=checked]:translate-x-[0.75rem]" 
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
          className="h-6 w-11 [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-[1.375rem]" 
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

// ===== Interactive Example =====

export const Interactive: Story = {
  render: () => {
    const [features, setFeatures] = React.useState({
      analytics: true,
      performance: false,
      errorReporting: true,
      betaFeatures: false
    });

    const enabledCount = Object.values(features).filter(Boolean).length;
    const totalCount = Object.keys(features).length;

    const handleToggleAll = () => {
      const allEnabled = enabledCount === totalCount;
      setFeatures({
        analytics: !allEnabled,
        performance: !allEnabled,
        errorReporting: !allEnabled,
        betaFeatures: !allEnabled
      });
    };

    return (
      <Card className="w-96">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Feature Flags</CardTitle>
              <CardDescription>
                {enabledCount} of {totalCount} features enabled
              </CardDescription>
            </div>
            <button
              onClick={handleToggleAll}
              className="text-sm text-primary-alt hover:underline"
            >
              {enabledCount === totalCount ? "Disable All" : "Enable All"}
            </button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="analytics">Analytics Tracking</Label>
              <p className="text-xs text-muted-foreground">
                Track user behavior and usage statistics
              </p>
            </div>
            <Switch
              id="analytics"
              checked={features.analytics}
              onCheckedChange={(checked) => setFeatures({ ...features, analytics: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="performance">Performance Monitoring</Label>
              <p className="text-xs text-muted-foreground">
                Monitor app performance metrics
              </p>
            </div>
            <Switch
              id="performance"
              checked={features.performance}
              onCheckedChange={(checked) => setFeatures({ ...features, performance: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="error-reporting">Error Reporting</Label>
              <p className="text-xs text-muted-foreground">
                Automatically report errors and crashes
              </p>
            </div>
            <Switch
              id="error-reporting"
              checked={features.errorReporting}
              onCheckedChange={(checked) => setFeatures({ ...features, errorReporting: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="beta-features">Beta Features</Label>
              <p className="text-xs text-muted-foreground">
                Enable experimental features (may be unstable)
              </p>
            </div>
            <Switch
              id="beta-features"
              checked={features.betaFeatures}
              onCheckedChange={(checked) => setFeatures({ ...features, betaFeatures: checked })}
            />
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive example with feature flags, toggle all functionality, and counter showing enabled features."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function InteractiveSwitchDemo() {
  const [features, setFeatures] = React.useState({
    analytics: true,
    performance: false,
    errorReporting: true,
    betaFeatures: false
  });

  const enabledCount = Object.values(features).filter(Boolean).length;
  const totalCount = Object.keys(features).length;

  const handleToggleAll = () => {
    const allEnabled = enabledCount === totalCount;
    setFeatures({
      analytics: !allEnabled,
      performance: !allEnabled,
      errorReporting: !allEnabled,
      betaFeatures: !allEnabled
    });
  };

  return (
    <Card className="w-96">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Feature Flags</CardTitle>
            <CardDescription>
              {enabledCount} of {totalCount} features enabled
            </CardDescription>
          </div>
          <button
            onClick={handleToggleAll}
            className="text-sm text-primary-alt hover:underline"
          >
            {enabledCount === totalCount ? "Disable All" : "Enable All"}
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="analytics">Analytics Tracking</Label>
            <p className="text-xs text-muted-foreground">
              Track user behavior and usage statistics
            </p>
          </div>
          <Switch
            id="analytics"
            checked={features.analytics}
            onCheckedChange={(checked) => setFeatures({ ...features, analytics: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="performance">Performance Monitoring</Label>
            <p className="text-xs text-muted-foreground">
              Monitor app performance metrics
            </p>
          </div>
          <Switch
            id="performance"
            checked={features.performance}
            onCheckedChange={(checked) => setFeatures({ ...features, performance: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="error-reporting">Error Reporting</Label>
            <p className="text-xs text-muted-foreground">
              Automatically report errors and crashes
            </p>
          </div>
          <Switch
            id="error-reporting"
            checked={features.errorReporting}
            onCheckedChange={(checked) => setFeatures({ ...features, errorReporting: checked })}
          />
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="beta-features">Beta Features</Label>
            <p className="text-xs text-muted-foreground">
              Enable experimental features (may be unstable)
            </p>
          </div>
          <Switch
            id="beta-features"
            checked={features.betaFeatures}
            onCheckedChange={(checked) => setFeatures({ ...features, betaFeatures: checked })}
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

// ===== Switch with Badge =====

export const WithBadge: Story = {
  render: () => {
    const [notifications, setNotifications] = React.useState(true);

    return (
      <div className="flex items-center justify-between w-80 p-4 rounded-lg border">
        <div className="flex items-center space-x-3">
          <Label htmlFor="notifications-badge" className="text-base font-medium">
            Notifications
          </Label>
          {notifications && (
            <span className="inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
              On
            </span>
          )}
        </div>
        <Switch
          id="notifications-badge"
          checked={notifications}
          onCheckedChange={setNotifications}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with a badge that appears when the switch is enabled."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchWithBadgeDemo() {
  const [notifications, setNotifications] = React.useState(true);

  return (
    <div className="flex items-center justify-between w-80 p-4 rounded-lg border">
      <div className="flex items-center space-x-3">
        <Label htmlFor="notifications-badge" className="text-base font-medium">
          Notifications
        </Label>
        {notifications && (
          <span className="inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
            On
          </span>
        )}
      </div>
      <Switch
        id="notifications-badge"
        checked={notifications}
        onCheckedChange={setNotifications}
      />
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

// ===== Category Selection Switches =====

export const CategorySelection: Story = {
  render: () => {
    const [categories, setCategories] = React.useState({
      webDev: true,
      dataAnalysis: false,
      graphicDesign: false
    });

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Professional Interests</CardTitle>
          <CardDescription>
            Switch to your preferred field
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
            <Label htmlFor="web-dev" className="text-sm font-medium">
              Web Development
            </Label>
            <Switch
              id="web-dev"
              checked={categories.webDev}
              onCheckedChange={(checked) => setCategories({ ...categories, webDev: checked })}
            />
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
            <Label htmlFor="data-analysis" className="text-sm font-medium">
              Data Analysis
            </Label>
            <Switch
              id="data-analysis"
              checked={categories.dataAnalysis}
              onCheckedChange={(checked) => setCategories({ ...categories, dataAnalysis: checked })}
            />
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
            <Label htmlFor="graphic-design" className="text-sm font-medium">
              Graphic Design
            </Label>
            <Switch
              id="graphic-design"
              checked={categories.graphicDesign}
              onCheckedChange={(checked) => setCategories({ ...categories, graphicDesign: checked })}
            />
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Category selection switches with background highlighting for better visibility."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CategorySelectionDemo() {
  const [categories, setCategories] = React.useState({
    webDev: true,
    dataAnalysis: false,
    graphicDesign: false
  });

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Professional Interests</CardTitle>
        <CardDescription>
          Switch to your preferred field
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
          <Label htmlFor="web-dev" className="text-sm font-medium">
            Web Development
          </Label>
          <Switch
            id="web-dev"
            checked={categories.webDev}
            onCheckedChange={(checked) => setCategories({ ...categories, webDev: checked })}
          />
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
          <Label htmlFor="data-analysis" className="text-sm font-medium">
            Data Analysis
          </Label>
          <Switch
            id="data-analysis"
            checked={categories.dataAnalysis}
            onCheckedChange={(checked) => setCategories({ ...categories, dataAnalysis: checked })}
          />
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg border bg-muted/50">
          <Label htmlFor="graphic-design" className="text-sm font-medium">
            Graphic Design
          </Label>
          <Switch
            id="graphic-design"
            checked={categories.graphicDesign}
            onCheckedChange={(checked) => setCategories({ ...categories, graphicDesign: checked })}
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

// ===== Privacy Settings =====

export const PrivacySettings: Story = {
  render: () => {
    const [privacy, setPrivacy] = React.useState({
      profilePublic: true,
      showEmail: false,
      showPhone: false,
      allowMessages: true
    });

    return (
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Privacy Settings</CardTitle>
          <CardDescription>
            Control your privacy and visibility
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="profile-public" className="text-sm font-medium">
                  Public Profile
                </Label>
                <p className="text-xs text-muted-foreground">
                  Make your profile visible to everyone
                </p>
              </div>
              <Switch
                id="profile-public"
                checked={privacy.profilePublic}
                onCheckedChange={(checked) => setPrivacy({ ...privacy, profilePublic: checked })}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="show-email" className="text-sm font-medium">
                  Show Email Address
                </Label>
                <p className="text-xs text-muted-foreground">
                  Display email on your profile
                </p>
              </div>
              <Switch
                id="show-email"
                checked={privacy.showEmail}
                onCheckedChange={(checked) => setPrivacy({ ...privacy, showEmail: checked })}
                disabled={!privacy.profilePublic}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="show-phone" className="text-sm font-medium">
                  Show Phone Number
                </Label>
                <p className="text-xs text-muted-foreground">
                  Display phone on your profile
                </p>
              </div>
              <Switch
                id="show-phone"
                checked={privacy.showPhone}
                onCheckedChange={(checked) => setPrivacy({ ...privacy, showPhone: checked })}
                disabled={!privacy.profilePublic}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="allow-messages" className="text-sm font-medium">
                  Allow Messages
                </Label>
                <p className="text-xs text-muted-foreground">
                  Let others send you messages
                </p>
              </div>
              <Switch
                id="allow-messages"
                checked={privacy.allowMessages}
                onCheckedChange={(checked) => setPrivacy({ ...privacy, allowMessages: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Privacy settings with conditional disabled states. Some switches are disabled based on other settings."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function PrivacySettingsDemo() {
  const [privacy, setPrivacy] = React.useState({
    profilePublic: true,
    showEmail: false,
    showPhone: false,
    allowMessages: true
  });

  return (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Privacy Settings</CardTitle>
        <CardDescription>
          Control your privacy and visibility
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="profile-public" className="text-sm font-medium">
                Public Profile
              </Label>
              <p className="text-xs text-muted-foreground">
                Make your profile visible to everyone
              </p>
            </div>
            <Switch
              id="profile-public"
              checked={privacy.profilePublic}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, profilePublic: checked })}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-email" className="text-sm font-medium">
                Show Email Address
              </Label>
              <p className="text-xs text-muted-foreground">
                Display email on your profile
              </p>
            </div>
            <Switch
              id="show-email"
              checked={privacy.showEmail}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showEmail: checked })}
              disabled={!privacy.profilePublic}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="show-phone" className="text-sm font-medium">
                Show Phone Number
              </Label>
              <p className="text-xs text-muted-foreground">
                Display phone on your profile
              </p>
            </div>
            <Switch
              id="show-phone"
              checked={privacy.showPhone}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showPhone: checked })}
              disabled={!privacy.profilePublic}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="allow-messages" className="text-sm font-medium">
                Allow Messages
              </Label>
              <p className="text-xs text-muted-foreground">
                Let others send you messages
              </p>
            </div>
            <Switch
              id="allow-messages"
              checked={privacy.allowMessages}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, allowMessages: checked })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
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

// ===== Dual Toggle Label Switch =====

export const DualToggleLabel: Story = {
  render: () => {
    const id = React.useId();
    const [checked, setChecked] = React.useState(false);

    const toggleSwitch = () => setChecked(prev => !prev);

    return (
      <div className="group inline-flex items-center gap-2" data-state={checked ? "checked" : "unchecked"}>
        <span
          id={`${id}-yes`}
          className="group-data-[state=checked]:text-muted-foreground cursor-pointer text-right text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(false)}
        >
          Yes
        </span>
        <Switch id={id} checked={checked} onCheckedChange={toggleSwitch} aria-labelledby={`${id}-yes ${id}-no`} />
        <span
          id={`${id}-no`}
          className="group-data-[state=unchecked]:text-muted-foreground cursor-pointer text-left text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(true)}
        >
          No
        </span>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with clickable labels on both sides that control the switch state."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useId, useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchDualToggleLabelDemo() {
  const id = useId();
  const [checked, setChecked] = useState(false);

  const toggleSwitch = () => setChecked(prev => !prev);

  return (
    <div className="group inline-flex items-center gap-2" data-state={checked ? "checked" : "unchecked"}>
      <span
        id={\`\${id}-yes\`}
        className="group-data-[state=checked]:text-muted-foreground cursor-pointer text-right text-sm font-medium"
        aria-controls={id}
        onClick={() => setChecked(false)}
      >
        Yes
      </span>
      <Switch id={id} checked={checked} onCheckedChange={toggleSwitch} aria-labelledby={\`\${id}-yes \${id}-no\`} />
      <span
        id={\`\${id}-no\`}
        className="group-data-[state=unchecked]:text-muted-foreground cursor-pointer text-left text-sm font-medium"
        aria-controls={id}
        onClick={() => setChecked(true)}
      >
        No
      </span>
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

// ===== Dual Icon Label Switch =====

export const DualIconLabel: Story = {
  render: () => {
    const id = React.useId();
    const [checked, setChecked] = React.useState(true);

    const toggleSwitch = () => setChecked(prev => !prev);

    return (
      <div className="group inline-flex items-center gap-2" data-state={checked ? "checked" : "unchecked"}>
        <span
          id={`${id}-light`}
          className="group-data-[state=checked]:text-muted-foreground/70 cursor-pointer text-left text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(false)}
        >
          <SunIcon className="size-4" aria-hidden="true" />
        </span>
        <Switch
          id={id}
          checked={checked}
          onCheckedChange={toggleSwitch}
          aria-labelledby={`${id}-dark ${id}-light`}
          aria-label="Toggle between dark and light mode"
        />
        <span
          id={`${id}-dark`}
          className="group-data-[state=unchecked]:text-muted-foreground/70 cursor-pointer text-right text-sm font-medium"
          aria-controls={id}
          onClick={() => setChecked(true)}
        >
          <MoonIcon className="size-4" aria-hidden="true" />
        </span>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Switch with clickable icon labels on both sides for light/dark mode toggle."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useId, useState } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function SwitchDualIconLabelDemo() {
  const id = useId();
  const [checked, setChecked] = useState(true);

  const toggleSwitch = () => setChecked(prev => !prev);

  return (
    <div className="group inline-flex items-center gap-2" data-state={checked ? "checked" : "unchecked"}>
      <span
        id={\`\${id}-light\`}
        className="group-data-[state=checked]:text-muted-foreground/70 cursor-pointer text-left text-sm font-medium"
        aria-controls={id}
        onClick={() => setChecked(false)}
      >
        <SunIcon className="size-4" aria-hidden="true" />
      </span>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={toggleSwitch}
        aria-labelledby={\`\${id}-dark \${id}-light\`}
        aria-label="Toggle between dark and light mode"
      />
      <span
        id={\`\${id}-dark\`}
        className="group-data-[state=unchecked]:text-muted-foreground/70 cursor-pointer text-right text-sm font-medium"
        aria-controls={id}
        onClick={() => setChecked(true)}
      >
        <MoonIcon className="size-4" aria-hidden="true" />
      </span>
    </div>
  );
}`
      }
    }
  }
};

// ===== Card with Database Icon =====

export const CardDatabase: Story = {
  render: () => {
    const id = React.useId();

    return (
      <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
        <Switch
          id={id}
          className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
          aria-describedby={`${id}-description`}
        />
        <div className="flex grow items-center gap-3">
          <DatabaseIcon />
          <div className="grid grow gap-2">
            <Label htmlFor={id}>Backup</Label>
            <p id={`${id}-description`} className="text-muted-foreground text-xs">
              Backup every file from your project.
            </p>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Card layout with database icon for backup settings."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useId } from "react";
import { DatabaseIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchCardDatabaseDemo() {
  const id = useId();

  return (
    <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
      <Switch
        id={id}
        className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
        aria-describedby={\`\${id}-description\`}
      />
      <div className="flex grow items-center gap-3">
        <DatabaseIcon />
        <div className="grid grow gap-2">
          <Label htmlFor={id}>Backup</Label>
          <p id={\`\${id}-description\`} className="text-muted-foreground text-xs">
            Backup every file from your project.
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

// ===== Card with GitHub =====

export const CardGitHub: Story = {
  render: () => {
    const id = React.useId();

    return (
      <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
        <Switch
          id={id}
          className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
          aria-describedby={`${id}-description`}
        />
        <div className="flex grow items-center gap-3">
          <img
            src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/github-icon.png?width=20&height=20&format=auto"
            alt="GitHub Icon"
            className="size-5"
          />
          <div className="grid grow gap-2">
            <Label htmlFor={id}>Connect with GitHub</Label>
            <p id={`${id}-description`} className="text-muted-foreground text-xs">
              Access your projects direct from GitHub.
            </p>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Card layout with GitHub branding for repository integration."
      },
      source: {
        code: `'use client'

import * as React from "react";
import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchCardGitHubDemo() {
  const id = useId();

  return (
    <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
      <Switch
        id={id}
        className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
        aria-describedby={\`\${id}-description\`}
      />
      <div className="flex grow items-center gap-3">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/github-icon.png?width=20&height=20&format=auto"
          alt="GitHub Icon"
          className="size-5"
        />
        <div className="grid grow gap-2">
          <Label htmlFor={id}>Connect with GitHub</Label>
          <p id={\`\${id}-description\`} className="text-muted-foreground text-xs">
            Access your projects direct from GitHub.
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
