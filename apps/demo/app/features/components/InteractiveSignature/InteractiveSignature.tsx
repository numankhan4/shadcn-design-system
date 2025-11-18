import React from 'react';
import { 
  SignatureRoot,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
  SignatureTabs,
} from '@c4/reactui';

interface InteractiveSignatureProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveSignature({
  propValues = {},
  childrenText = ''
}: InteractiveSignatureProps) {
  const disabled = propValues.disabled || false;
  const defaultMode = propValues.defaultMode || 'draw';
  const showTabs = propValues.showTabs !== undefined ? propValues.showTabs : true;
  const showColorPicker = propValues.showColorPicker !== undefined ? propValues.showColorPicker : true;
  const showStrokeWidth = propValues.showStrokeWidth !== undefined ? propValues.showStrokeWidth : true;
  const showUndo = propValues.showUndo !== undefined ? propValues.showUndo : true;
  const showRedo = propValues.showRedo !== undefined ? propValues.showRedo : true;
  const showClear = propValues.showClear !== undefined ? propValues.showClear : true;
  const showDownload = propValues.showDownload !== undefined ? propValues.showDownload : true;
  const width = propValues.width || 560;
  const height = propValues.height || 300;
  const defaultStrokeColor = propValues.defaultStrokeColor || '#1F2937';
  const defaultStrokeWidth = propValues.defaultStrokeWidth || 2;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <SignatureRoot 
        disabled={disabled}
        defaultMode={defaultMode as 'draw' | 'upload'}
        showTabs={showTabs}
        defaultStrokeColor={defaultStrokeColor}
        defaultStrokeWidth={defaultStrokeWidth}
      >
        {showTabs && <SignatureTabs />}
        <SignatureCanvas 
          width={width} 
          height={height}
        />
        <SignatureUpload 
          width={width}
          height={height}
        />
        <SignatureToolbar 
          showColorPicker={showColorPicker}
          showStrokeWidth={showStrokeWidth}
          showUndo={showUndo}
          showRedo={showRedo}
          showClear={showClear}
          showDownload={showDownload}
        />
      </SignatureRoot>
    </div>
  );
}
