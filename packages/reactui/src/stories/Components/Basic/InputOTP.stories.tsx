import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '../../../components/ui/input-otp';

import {
  useForm
} from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from '../../../components/ui/Button';
import { useId } from 'react';
import { Label } from '../../../components/ui/label'

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../components/ui/form"

const meta: Meta<typeof InputOTP> = {
  title: 'Components/Basic/Input OTP',
  component: InputOTP,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible one-time password component with copy paste functionality.'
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
  tags: ['autodocs'],
  argTypes: {
    maxLength: { control: 'number' },
    pattern: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    maxLength: 6,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  render: (args) => (
    <>
  <InputOTP {...args} maxLength={args.maxLength ?? 6}>
        <InputOTPGroup>
          {Array.from({ length: Math.ceil(args.maxLength / 2) }).map((_, i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {Array.from({
            length: args.maxLength - Math.ceil(args.maxLength / 2),
          }).map((_, j) => (
            <InputOTPSlot key={j + Math.ceil(args.maxLength / 2)} index={j + Math.ceil(args.maxLength / 2)} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </>
  ),
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = React.useState('');
    return (
      <>
        <InputOTP
          {...args}
          maxLength={args.maxLength ?? 6}
          value={value}
          onChange={(val) => {
            setValue(val);
          }}
          onComplete={(val) => {
            // you can handle submit after full fill
            console.log('OTP complete:', val);
          }}
        >
          <InputOTPGroup>
            {Array.from({ length: Math.ceil(args.maxLength / 2) }).map((_, i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            {Array.from({
              length: args.maxLength - Math.ceil(args.maxLength / 2),
            }).map((_, j) => (
              <InputOTPSlot key={j + Math.ceil(args.maxLength / 2)} index={j + Math.ceil(args.maxLength / 2)} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <div className="text-center text-sm mt-5">
          {value === "" ? (
            <>Enter your one-time password.</>
          ) : (
            <>You entered: {value}</>
          )}
        </div>
      </>
    );
  },
};

export const AlphanumericPattern: Story = {
  args: {
    pattern: `^[a-zA-Z0-9]+$`,
    maxLength: 6,
  },
  render: (args) => (
  <InputOTP {...args} maxLength={args.maxLength ?? 6}>
      <InputOTPGroup>
        {Array.from({ length: Math.ceil(args.maxLength / 2) }).map((_, i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {Array.from({
          length: args.maxLength - Math.ceil(args.maxLength / 2),
        }).map((_, j) => (
          <InputOTPSlot key={j + Math.ceil(args.maxLength / 2)} index={j + Math.ceil(args.maxLength / 2)} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
};

export const Nummeric: Story = {
  render: (args) => {
    const id = useId()
    return (
     <div className='space-y-3'>
      <Label htmlFor={id}>Input OTP with resend</Label>
      <InputOTP id={id} maxLength={4} pattern="^\d+$">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    maxLength: 6,
  },
  render: (args) => (
  <InputOTP {...args} maxLength={args.maxLength ?? 6}>
      <InputOTPGroup>
        {Array.from({ length: Math.ceil(args.maxLength / 2) }).map((_, i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {Array.from({
          length: args.maxLength - Math.ceil(args.maxLength / 2),
        }).map((_, j) => (
          <InputOTPSlot key={j + Math.ceil(args.maxLength / 2)} index={j + Math.ceil(args.maxLength / 2)} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
};
export const WithoutSeparator: Story = {
  render: (args) => (
  <InputOTP {...args} maxLength={args.maxLength ?? 6}>
      <InputOTPGroup>
        {Array.from({ length: args.maxLength }).map((_, i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
};
export const DifferentLengths: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {[4, 6, 8].map((len) => (
        <div key={len}>
          <h5>Length = {len}</h5>
          <InputOTP maxLength={len}>
            <InputOTPGroup>
              {Array.from({ length: Math.ceil(len / 2) }).map((_, i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              {Array.from({
                length: len - Math.ceil(len / 2),
              }).map((_, j) => (
                <InputOTPSlot key={j + Math.ceil(len / 2)} index={j + Math.ceil(len / 2)} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>
      ))}
    </div>
  ),
};


const FormSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
})


export const OTPForm: Story = {

  render: (args) => {
    const form = useForm<z.infer<typeof FormSchema>>({
      resolver: zodResolver(FormSchema),
      defaultValues: {
        pin: "",
      },
    })
    function onSubmit(data: z.infer<typeof FormSchema>) {
      alert("You submitted the following values"+ JSON.stringify(data, null, 2))
      // toast("You submitted the following values", {
      //   description: (
      //     <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
      //       <code className="text-white">{JSON.stringify(data, null, 2)}</code>
      //     </pre>
      //   ),
      // })
    }
    return (
      <>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
            <FormField
              control={form.control}
              name="pin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>One-Time Password</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormDescription>
                    Please enter the one-time password sent to your phone.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </>
    );
  },
};


export const InputOTPResend: Story = {

  render: (args) => {
    const id = useId()
    return (
     <div className='space-y-3'>
      <Label htmlFor={id}>Input OTP with resend</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <p className='text-muted-foreground text-xs'>
        Didn&apos;t get the code?{' '}
        <a onClick={()=>alert("OTP sent again")} className='text-primary hover:underline'>
          Resend code
        </a>
      </p>
    </div>
    );
  },
};