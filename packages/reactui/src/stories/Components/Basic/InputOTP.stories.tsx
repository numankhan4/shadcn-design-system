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
import { useId, useEffect, useState } from 'react';
import { Label } from '../../../components/ui/label'
import { DotIcon } from 'lucide-react'

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../components/ui/form"

const meta = {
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
} satisfies Meta<typeof InputOTP>;

export default meta;

type InputOTPComponentProps = React.ComponentProps<typeof InputOTP>;
type InputOTPStoryArgs = InputOTPComponentProps & {
  maxLength?: number;
};

type Story = StoryObj<InputOTPStoryArgs>;

const DEFAULT_MAX_LENGTH = 6;

const resolveGroupSizes = (rawLength: number | undefined) => {
  const total = Number.isFinite(rawLength) && rawLength ? Math.max(rawLength, 1) : DEFAULT_MAX_LENGTH;
  const firstGroup = Math.ceil(total / 2);
  return {
    total,
    firstGroup,
    secondGroup: Math.max(total - firstGroup, 0),
  };
};

const renderSplitGroups = (firstGroup: number, secondGroup: number) => (
  <>
    <InputOTPGroup>
      {Array.from({ length: firstGroup }).map((_, index) => (
        <InputOTPSlot key={index} index={index} />
      ))}
    </InputOTPGroup>
    {secondGroup > 0 && (
      <>
        <InputOTPSeparator />
        <InputOTPGroup>
          {Array.from({ length: secondGroup }).map((_, index) => (
            <InputOTPSlot key={index + firstGroup} index={index + firstGroup} />
          ))}
        </InputOTPGroup>
      </>
    )}
  </>
);


export const Default: Story = {
  render: (args: InputOTPStoryArgs) => {
    const { total, firstGroup, secondGroup } = resolveGroupSizes(args.maxLength);
    const { maxLength: _ignored, render: _render, children: _children, ...inputProps } = args;

    return (
      <InputOTP {...inputProps} maxLength={total} pattern="^\d+$">
        {renderSplitGroups(firstGroup, secondGroup)}
      </InputOTP>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function InputOTPDemo() {
  return (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}`
      }
    }
  }
};

export const Controlled: Story = {
  render: (args: InputOTPStoryArgs) => {
    const [value, setValue] = React.useState('');
    const { total, firstGroup, secondGroup } = resolveGroupSizes(args.maxLength);
    const { maxLength: _ignored, render: _render, children: _children, ...inputProps } = args;

    return (
      <>
        <InputOTP
          {...inputProps}
          maxLength={total}
          pattern="^\d+$"
          value={value}
          onChange={(val) => {
            setValue(val);
          }}
          onComplete={(val) => {
            // you can handle submit after full fill
            console.log('OTP complete:', val);
          }}
        >
          {renderSplitGroups(firstGroup, secondGroup)}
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
  parameters: {
    docs: {
      source: {
        code: `import React from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function InputOTPControlled() {
  const [value, setValue] = React.useState("");

  return (
    <>
      <InputOTP
        maxLength={6}
        value={value}
        onChange={(val) => setValue(val)}
        onComplete={(val) => console.log("OTP complete:", val)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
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
}`
      }
    }
  }
};

export const AlphanumericPattern: Story = {
  args: {
    pattern: `^[a-zA-Z0-9]+$`,
    maxLength: 6,
  },
  render: (args: InputOTPStoryArgs) => {
    const { total, firstGroup, secondGroup } = resolveGroupSizes(args.maxLength);
    const { maxLength: _ignored, render: _render, children: _children, ...inputProps } = args;

    return (
      <InputOTP {...inputProps} maxLength={total}>
        {renderSplitGroups(firstGroup, secondGroup)}
      </InputOTP>
    );
  },
};

export const Nummeric: Story = {
  render: (_args: InputOTPStoryArgs) => {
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
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPNumeric() {
  const id = useId();
  
  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP with resend</Label>
      <InputOTP id={id} maxLength={4} pattern="^\\d+$">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    maxLength: 6,
  },
  render: (args: InputOTPStoryArgs) => {
    const { total, firstGroup, secondGroup } = resolveGroupSizes(args.maxLength);
    const { maxLength: _ignored, render: _render, children: _children, ...inputProps } = args;

    return (
      <InputOTP {...inputProps} maxLength={total} pattern="^\d+$">
        {renderSplitGroups(firstGroup, secondGroup)}
      </InputOTP>
    );
  },
};
export const WithoutSeparator: Story = {
  render: (args: InputOTPStoryArgs) => {
    const { total } = resolveGroupSizes(args.maxLength);
    const { maxLength: _ignored, render: _render, children: _children, ...inputProps } = args;

    return (
      <InputOTP {...inputProps} maxLength={total} pattern="^\d+$">
        <InputOTPGroup>
          {Array.from({ length: total }).map((_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    );
  },
};
export const DifferentLengths: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {[4, 6, 8].map((len) => (
        <div key={len}>
          <h5>Length = {len}</h5>
          <InputOTP maxLength={len} pattern="^\d+$">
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

  render: (_args: InputOTPStoryArgs) => {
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
                    <InputOTP maxLength={6} pattern="^\d+$" {...field}>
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
  render: (_args: InputOTPStoryArgs) => {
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
      <p className='text-muted-foreground text-xs'>
        Didn&apos;t get the code?{' '}
        <a onClick={()=>alert("OTP sent again")} className='text-primary hover:underline'>
          Resend code
        </a>
      </p>
    </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPResend() {
  const id = useId();
  
  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP with resend</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-muted-foreground text-xs">
        Didn't get the code?{" "}
        <a onClick={() => alert("OTP sent again")} className="text-primary hover:underline">
          Resend code
        </a>
      </p>
    </div>
  );
}`
      }
    }
  }
};

export const InputOTPWithResendTimer: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const [timeLeft, setTimeLeft] = useState(30)
    const id = useId()

    useEffect(() => {
      if (timeLeft > 0) {
        const timer = setTimeout(() => {
          setTimeLeft(prev => prev - 1)
        }, 1000)

        return () => clearTimeout(timer)
      }
    }, [timeLeft])

    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60

      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const handleResend = () => {
      setTimeLeft(60)
    }

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP with resend timer</Label>
        <InputOTP id={id} maxLength={4} pattern="^\d+$">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
        <p className='text-muted-foreground text-xs'>
          {timeLeft > 0 ? (
            `Resend available in ${formatTime(timeLeft)}`
          ) : (
            <a
              href='#'
              onClick={e => {
                e.preventDefault()
                handleResend()
              }}
              className='hover:text-primary underline'
            >
              Resend code
            </a>
          )}
        </p>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId, useEffect, useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPWithResendTimer() {
  const [timeLeft, setTimeLeft] = useState(30);
  const id = useId();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return \`\${mins.toString().padStart(2, "0")}:\${secs.toString().padStart(2, "0")}\`;
  };

  const handleResend = () => {
    setTimeLeft(60);
  };

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP with resend timer</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-muted-foreground text-xs">
        {timeLeft > 0 ? (
          \`Resend available in \${formatTime(timeLeft)}\`
        ) : (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleResend();
            }}
            className="hover:text-primary underline"
          >
            Resend code
          </a>
        )}
      </p>
    </div>
  );
}`
      }
    }
  }
};

export const InputOTPOutlined: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const id = useId()

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP outlined</Label>
        <InputOTP id={id} maxLength={4} pattern="^\d+$">
          <InputOTPGroup className='gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border'>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPOutlined() {
  const id = useId();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP outlined</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  },
};

export const InputOTPFilled: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const id = useId()

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP filled</Label>
        <InputOTP id={id} maxLength={4} pattern="^\d+$">
          <InputOTPGroup className='*:data-[slot=input-otp-slot]:bg-muted gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:border-transparent *:data-[slot=input-otp-slot]:shadow-none'>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPFilled() {
  const id = useId();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP filled</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup className="*:data-[slot=input-otp-slot]:bg-muted gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:border-transparent *:data-[slot=input-otp-slot]:shadow-none">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  },
};

export const InputOTPMinimal: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const id = useId()

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP minimal</Label>
        <InputOTP id={id} maxLength={4} pattern="^\d+$">
          <InputOTPGroup className='gap-2 *:data-[active=true]:ring-0 *:data-[slot=input-otp-slot]:rounded-none *:data-[slot=input-otp-slot]:border-0 *:data-[slot=input-otp-slot]:border-b-2 *:data-[slot=input-otp-slot]:shadow-none *:dark:data-[slot=input-otp-slot]:bg-transparent'>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPMinimal() {
  const id = useId();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP minimal</Label>
      <InputOTP id={id} maxLength={4}>
        <InputOTPGroup className="gap-2 *:data-[active=true]:ring-0 *:data-[slot=input-otp-slot]:rounded-none *:data-[slot=input-otp-slot]:border-0 *:data-[slot=input-otp-slot]:border-b-2 *:data-[slot=input-otp-slot]:shadow-none *:dark:data-[slot=input-otp-slot]:bg-transparent">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  },
};

export const InputOTPOutlinedGrouped: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const id = useId()

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP Outline Grouped</Label>
        <InputOTP id={id} maxLength={6} pattern="^\d+$">
          <InputOTPGroup className='gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border'>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup className='gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border'>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPOutlinedGrouped() {
  const id = useId();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP Outline Grouped</Label>
      <InputOTP id={id} maxLength={6}>
        <InputOTPGroup className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup className="gap-2 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  },
};

export const InputOTPCustomSeparator: Story = {
  render: (_args: InputOTPStoryArgs) => {
    const id = useId()

    return (
      <div className='space-y-3'>
        <Label htmlFor={id}>Input OTP Custom Separator</Label>
        <InputOTP id={id} maxLength={6} pattern="^\d+$">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <div role='separator' className='text-muted-foreground'>
            <DotIcon />
          </div>
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    )
  },
  parameters: {
    docs: {
      source: {
        code: `import { useId } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { DotIcon } from "lucide-react";

export default function InputOTPCustomSeparator() {
  const id = useId();

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>Input OTP Custom Separator</Label>
      <InputOTP id={id} maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <div role="separator" className="text-muted-foreground">
          <DotIcon />
        </div>
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}`
      }
    }
  },
};