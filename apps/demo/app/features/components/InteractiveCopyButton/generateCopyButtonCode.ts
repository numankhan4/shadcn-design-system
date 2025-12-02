export function generateCopyButtonCode(propValues: Record<string, any>): string {
  const textToCopy = propValues.textToCopy || 'npm install @c4/reactui';
  const label = propValues.label || 'Copy';
  const copiedLabel = propValues.copiedLabel || 'Copied';
  const size = propValues.size || 'md';
  const iconPosition = propValues.iconPosition || 'end';
  const gap = propValues.gap;
  const variant = propValues.variant || 'default';
  const disabled = propValues.disabled || false;
  const copiedDuration = propValues.copiedDuration || 2000;
  const iconColor = propValues.iconColor || '';
  const textColor = propValues.textColor || '';

  // Build props array
  const props: string[] = [];
  
  props.push(`textToCopy="${textToCopy}"`);
  
  if (label !== 'Copy') {
    props.push(`label="${label}"`);
  }
  
  if (copiedLabel !== 'Copied') {
    props.push(`copiedLabel="${copiedLabel}"`);
  }
  
  if (size !== 'md') {
    props.push(`size="${size}"`);
  }
  
  if (iconPosition !== 'end') {
    props.push(`iconPosition="${iconPosition}"`);
  }
  
  if (gap) {
    props.push(`gap="${gap}"`);
  }
  
  if (variant !== 'default') {
    props.push(`variant="${variant}"`);
  }
  
  if (disabled) {
    props.push(`disabled`);
  }
  
  if (copiedDuration !== 2000) {
    props.push(`copiedDuration={${copiedDuration}}`);
  }
  
  if (iconColor) {
    props.push(`iconColor="${iconColor}"`);
  }
  
  if (textColor) {
    props.push(`textColor="${textColor}"`);
  }

  // Build the component code
  const propsString = props.length > 0 ? '\n  ' + props.join('\n  ') + '\n' : '';

  return `import { CopyButtonPro } from '@c4/reactui';

export default function CopyButtonExample() {
  return (
    <CopyButtonPro${propsString}/>
  );
}`;
}
