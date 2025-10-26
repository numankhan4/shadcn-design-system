'use client';

import { useState } from 'react';
import { Textarea } from '@c4/reactui';
import { Label } from '@c4/reactui';

export type TextareaVariant = 'default' | 'disabled' | 'withError' | 'withCharacterCount' | 'autoResize' | 'withLabel';

export interface InteractiveTextareaProps {
  variant?: TextareaVariant;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  maxLength?: number;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  className?: string;
}

export const InteractiveTextarea = ({ 
  variant = 'default',
  placeholder = 'Type your message here.',
  disabled = false,
  rows = 4,
  maxLength = 100,
  resize = 'vertical',
  className = '',
}: InteractiveTextareaProps) => {
  const [value, setValue] = useState('');
  
  const resizeClass = {
    none: 'resize-none',
    vertical: 'resize-y',
    horizontal: 'resize-x',
    both: 'resize'
  }[resize || 'vertical'];

  const handleAutoResize = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (variant === 'autoResize') {
      e.target.style.height = 'auto';
      e.target.style.height = `${e.target.scrollHeight}px`;
    }
    setValue(e.target.value);
  };

  const renderTextarea = () => {
    const baseProps = {
      placeholder,
      disabled,
      rows,
      className: `${resizeClass} ${className}`,
      value,
      onChange: handleAutoResize,
    };

    switch (variant) {
      case 'disabled':
        return (
          <Textarea 
            {...baseProps} 
            disabled={true} 
          />
        );

      case 'withError':
        return (
          <div className="grid w-full gap-1.5">
            <Label htmlFor="feedback">Feedback</Label>
            <Textarea 
              {...baseProps} 
              id="feedback" 
              className={`${baseProps.className} border-red-500 focus-visible:ring-red-500`}
            />
            <p className="text-sm text-red-500">This field is required.</p>
          </div>
        );

      case 'withCharacterCount':
        return (
          <div className="grid w-full gap-1.5">
            <Label htmlFor="charCount">Your message</Label>
            <Textarea
              {...baseProps}
              id="charCount"
              maxLength={maxLength}
              placeholder="Type something..."
            />
            <p className={`text-sm ${value.length === maxLength ? "text-red-500" : "text-slate-500"}`}>
              {value.length}/{maxLength} characters
            </p>
          </div>
        );

      case 'autoResize':
        return (
          <Textarea
            {...baseProps}
            placeholder="This textarea grows as you type..."
            style={{ overflow: "hidden" }}
          />
        );

      case 'withLabel':
        return (
          <div className="grid w-full gap-1.5">
            <Label htmlFor="message">Your message</Label>
            <Textarea 
              {...baseProps} 
              id="message" 
              aria-describedby="message-desc" 
            />
            <p id="message-desc" className="text-sm text-slate-500">
              Please keep your message concise and relevant.
            </p>
          </div>
        );

      default:
        return <Textarea {...baseProps} />;
    }
  };

  return (
    <div className="w-full max-w-md">
      {renderTextarea()}
    </div>
  );
};