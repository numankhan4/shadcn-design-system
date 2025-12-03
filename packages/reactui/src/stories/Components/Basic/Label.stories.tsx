import { Meta, StoryObj } from "@storybook/react";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/Input";
import { Checkbox } from "../../../components/ui/checkbox";
import { Textarea } from "../../../components/ui/textarea";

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

export const CheckboxWithLabel: Story = {
	render: () => (
		<div className="flex items-center space-x-2">
			<Checkbox id="terms" />
			<Label htmlFor="terms">Accept terms and conditions</Label>
		</div>
	),
	name: "Checkbox with Label",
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


export const LabelWithIcon: Story = {
	render: () => (
		<div className="flex flex-col gap-2 w-72">
			<Label htmlFor="email-icon" className="flex items-center gap-1">
				Email address
				<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none">
					<path d="M5.375 10.375C8.13642 10.375 10.375 8.13642 10.375 5.375C10.375 2.61358 8.13642 0.375 5.375 0.375C2.61358 0.375 0.375 2.61358 0.375 5.375C0.375 8.13642 2.61358 10.375 5.375 10.375Z" stroke="#636363" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round"/>
				</svg>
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
	name: "Checkbox with Label",
};
