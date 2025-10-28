import { Meta, StoryObj } from "@storybook/react";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/Input";
import { Checkbox } from "../../../components/ui/checkbox";
import { Textarea } from "../../../components/ui/textarea";

const meta: Meta<typeof Label> = {
	title: "Components/Basic/Label",
	component: Label,
	tags: ['!autodocs', '!dev'],
	 parameters: {
    layout: 'centered',
    docs: {
      disable: true,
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
