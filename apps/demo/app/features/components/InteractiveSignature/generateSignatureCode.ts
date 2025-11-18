interface GenerateSignatureCodeProps {
  disabled?: boolean;
  defaultMode?: 'draw' | 'upload';
  showTabs?: boolean;
  showColorPicker?: boolean;
  showStrokeWidth?: boolean;
  showUndo?: boolean;
  showRedo?: boolean;
  showClear?: boolean;
  showDownload?: boolean;
  width?: number;
  height?: number;
  defaultStrokeColor?: string;
  defaultStrokeWidth?: number;
}

export function generateSignatureCode({
  disabled = false,
  defaultMode = 'draw',
  showTabs = true,
  showColorPicker = true,
  showStrokeWidth = true,
  showUndo = true,
  showRedo = true,
  showClear = true,
  showDownload = true,
  width = 560,
  height = 300,
  defaultStrokeColor = '#1F2937',
  defaultStrokeWidth = 2
}: GenerateSignatureCodeProps = {}): string {
  const imports = `import { 
  SignatureRoot,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
  SignatureTabs,
} from '@c4/reactui';`;

  // Build SignatureRoot props
  const rootProps: string[] = [];
  if (disabled) rootProps.push('disabled={true}');
  if (defaultMode !== 'draw') rootProps.push(`defaultMode="${defaultMode}"`);
  if (!showTabs) rootProps.push('showTabs={false}');
  if (defaultStrokeColor !== '#1F2937') rootProps.push(`defaultStrokeColor="${defaultStrokeColor}"`);
  if (defaultStrokeWidth !== 2) rootProps.push(`defaultStrokeWidth={${defaultStrokeWidth}}`);

  const rootPropsString = rootProps.length > 0 ? `\n        ${rootProps.join('\n        ')}` : '';

  // Build SignatureCanvas props
  const canvasProps: string[] = [];
  if (width !== 560) canvasProps.push(`width={${width}}`);
  if (height !== 300) canvasProps.push(`height={${height}}`);
  const canvasPropsString = canvasProps.length > 0 ? ` ${canvasProps.join(' ')}` : '';

  // Build SignatureUpload props
  const uploadProps: string[] = [];
  if (width !== 560) uploadProps.push(`width={${width}}`);
  if (height !== 300) uploadProps.push(`height={${height}}`);
  const uploadPropsString = uploadProps.length > 0 ? ` ${uploadProps.join(' ')}` : '';

  // Build SignatureToolbar props
  const toolbarProps: string[] = [];
  if (!showColorPicker) toolbarProps.push('showColorPicker={false}');
  if (!showStrokeWidth) toolbarProps.push('showStrokeWidth={false}');
  if (!showUndo) toolbarProps.push('showUndo={false}');
  if (!showRedo) toolbarProps.push('showRedo={false}');
  if (!showClear) toolbarProps.push('showClear={false}');
  if (!showDownload) toolbarProps.push('showDownload={false}');
  const toolbarPropsString = toolbarProps.length > 0 ? `\n          ${toolbarProps.join('\n          ')}\n        ` : '';

  const component = `<SignatureRoot${rootPropsString}>
        ${showTabs ? '<SignatureTabs />' : ''}
        <SignatureCanvas${canvasPropsString} />
        <SignatureUpload${uploadPropsString} />
        <SignatureToolbar${toolbarPropsString ? ` ${toolbarPropsString}` : ' '}/>
      </SignatureRoot>`;

  return `${imports}

export function SignatureExample() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      ${component}
    </div>
  );
}`;
}
