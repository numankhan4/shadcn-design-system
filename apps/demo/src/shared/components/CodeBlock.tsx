'use client';

import { useState } from 'react';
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
    <div className={`relative rounded-lg border bg-gray-50 dark:bg-gray-900 ${className}`}>
      {(title || showCopy) && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700">
          {title && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {title}
            </span>
          )}
          {showCopy && (
            <button
              onClick={() => copy(formattedCode)}
              className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 rounded border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
            >
              {copied ? (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      )}
      <pre className="p-4 text-sm overflow-x-auto">
        <code className={`language-${language} text-gray-800 dark:text-gray-200`}>
          {formattedCode}
        </code>
      </pre>
    </div>
  );
}