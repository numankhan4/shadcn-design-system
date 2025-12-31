import type { Meta, StoryObj } from '@storybook/react';
import { useState } from "react";
import { Button } from "@c4/reactui/components/ui/Button";
import { Label } from "@c4/reactui/components/ui/label";
import { Textarea } from "@c4/reactui/components/ui/textarea";

/**
 * Displays a form textarea or a component that looks like a textarea.
 */
const meta = {
  title: "Components/Basic/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    disabled: {
      control: "boolean",
    },
    placeholder: {
      control: "text",
    },
  },
  args: {
    placeholder: "Type your message here.",
    disabled: false,
  },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default form of the textarea. */
export const Default: Story = {
  render: (args) => (
    <Textarea 
      {...args}
      className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
    />
  ),
};

/** Demonstrates placeholder text functionality. */
export const WithPlaceholder: Story = {
  args: {
    placeholder: "Share your thoughts...",
  },
  render: (args) => (
    <Textarea 
      {...args}
      className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
    />
  ),
};

/** Disabled state styling and behavior. */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => (
    <Textarea 
      {...args}
      className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
    />
  ),
};

/** Error state with validation feedback. */
export const WithError: Story = {
  render: (args) => (
    <div className="grid w-full gap-1.5">
      <Label htmlFor="feedback">Feedback</Label>
      <Textarea 
        {...args}
        id="feedback" 
        className="min-h-[60px] border-destructive focus-visible:ring-destructive [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600" 
        aria-describedby="feedback-error"
        aria-invalid="true"
      />
      <p id="feedback-error" className="text-sm text-destructive">This field is required.</p>
    </div>
  ),
};


/** Live character counting with limit validation. */
export const WithCharacterCount: Story = {
  render: () => {
    const [value, setValue] = useState("");
    const maxChars = 100;

    return (
      <div className="grid w-full gap-1.5">
        <Label htmlFor="charCount">Your message</Label>
        <Textarea
          id="charCount"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={maxChars}
          placeholder="Type something..."
          className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
        />
        <p className={`text-sm ${value.length === maxChars ? "text-red-500" : "text-slate-500"}`}>
          {value.length}/{maxChars} characters
        </p>
      </div>
    );
  },
};

/** Dynamic height adjustment based on content. */
export const AutoResize: Story = {
  render: () => {
    const [value, setValue] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      e.target.style.height = "auto";
      e.target.style.height = `${e.target.scrollHeight}px`;
      setValue(e.target.value);
    };

    return (
      <Textarea
        placeholder="This textarea grows as you type..."
        value={value}
        onChange={handleChange}
        style={{ overflow: "hidden" }}
        className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
      />
    );
  },
};

/** Proper form labeling for accessibility. */
export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-full gap-2.5">
      <Label htmlFor="message">Your message</Label>
      <Textarea 
        {...args}
        id="message" 
        aria-describedby="message-desc"
        className="min-h-[60px] [&::-webkit-resizer]:bg-gray-400 dark:[&::-webkit-resizer]:bg-gray-600"
      />
      <p id="message-desc" className="text-sm text-slate-500">
        Please keep your message concise and relevant.
      </p>
    </div>
  ),
};
