'use client';

import { useState } from 'react';
import { Button } from '@c4/reactui';
import { Copy, Tickcircle } from '@c4/icons/react/components';
import { useClipboard } from '../hooks';
import { formatCode } from '../utils/helpers';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showCopy?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = 'tsx',
  title,
  showCopy = true,
  className = '',
}: CodeBlockProps) {
  const { copied, copy } = useClipboard();
  const formattedCode = formatCode(code);

  return (
    <div className={`relative rounded-lg border bg-muted/50 ${className}`}>
      {(title || showCopy) && (
        <div className="flex items-center justify-between px-4 py-2 border-b">
          {title && (
            <span className="text-sm font-medium text-foreground">
              {title}
            </span>
          )}
          {showCopy && (
            <Button
              onClick={() => copy(formattedCode)}
              variant="ghost"
              size="sm"
              className="h-7 gap-1 text-xs"
            >
              {copied ? (
                <>
                  <Tickcircle className="w-3 h-3" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </Button>
          )}
        </div>
      )}
      <pre className="p-4 text-sm overflow-x-auto">
        <code className={`language-${language} text-foreground`}>
          {formattedCode}
        </code>
      </pre>
    </div>
  );
}