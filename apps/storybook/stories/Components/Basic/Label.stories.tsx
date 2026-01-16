import { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "@c4/reactui/components/ui/label";
import { Input } from "@c4/reactui/components/ui/Input";
import { Checkbox } from "@c4/reactui/components/ui/checkbox";
import { Textarea } from "@c4/reactui/components/ui/textarea";
import { InfoIcon } from "@c4/shad-icons";

const meta: Meta<typeof Label> = {
	title: "Components/Basic/Label",
	component: Label,
	tags: ["autodocs"],
	 parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Renders an accessible label associated with controls.'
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
};
export default meta;
type Story = StoryObj<typeof Label>;

export const InputWithLabel: Story = {
	render: () => (
		<div className="flex flex-col gap-2 w-72">
			<Label htmlFor="email">Email address</Label>
			<Input id="email" type="email" placeholder="you@example.com" />
		</div>
	),
	name: "Input with Label",
};


export const LabelWithIcon: Story = {
	render: () => (
		<div className="flex flex-col gap-2 w-72">
			<Label htmlFor="email-icon" className="flex items-center gap-1">
				Email address
				<InfoIcon className="w-3.5 h-3.5" />
			</Label>
			<Input id="email-icon" type="email" placeholder="you@example.com" />
		</div>
	),
	name: "Label with Icon",
};

export const LabelWithRightText: Story = {
	render: () => (
		<div className="flex flex-col gap-2 w-72">
			<div className="flex items-center justify-between">
				<Label htmlFor="password">Password</Label>
				<span className="text-xs text-muted-foreground">Optional</span>
			</div>
			<Input id="password" type="password" placeholder="Enter password" />
		</div>
	),
	name: "Right Label",
};

export const TextareaWithLabel: Story = {
	render: () => (
		<div className="flex flex-col gap-2 w-72">
			<Label htmlFor="bio">Bio</Label>
			<Textarea id="bio" placeholder="Tell us about yourself..." />
		</div>
	),
	name: "Textarea with Label",
};

export const CheckboxWithLabel: Story = {
	render: () => (
		<div className="flex items-center space-x-2">
			<Checkbox id="terms" />
			<Label htmlFor="terms">Accept terms and conditions</Label>
		</div>
	),
	name: "Checkbox with Label",
};

export const CheckboxWithLabelAndHelper: Story = {
	render: () => (
		<div className="flex flex-col gap-1">
			<div className="flex items-center space-x-2">
				<Checkbox id="remember" />
				<Label htmlFor="remember">Remember me</Label>
			</div>
			<p className="text-xs text-muted-foreground ml-6">Save my login details for next time.</p>
		</div>
	),
	name: "Checkbox with Label and Helper Text",
};
