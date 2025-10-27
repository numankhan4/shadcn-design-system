import { InteractiveTextareaProps } from './InteractiveTextarea';

export const generateTextareaCode = (props: InteractiveTextareaProps) => {
  const { variant = 'default', placeholder, disabled, rows, maxLength, resize } = props;
  
  const resizeClass = {
    none: 'resize-none',
    vertical: 'resize-y',
    horizontal: 'resize-x',
    both: 'resize'
  }[resize || 'vertical'] as string;

  switch (variant) {
    case 'disabled':
      return `<Textarea disabled placeholder="${placeholder}" className="${resizeClass}" />`;
      
    case 'withError':
      return `<div className="grid w-full gap-1.5">
  <Label htmlFor="feedback">Feedback</Label>
  <Textarea 
    id="feedback" 
    placeholder="${placeholder}"
    className="${resizeClass} border-red-500 focus-visible:ring-red-500" 
  />
  <p className="text-sm text-red-500">This field is required.</p>
</div>`;

    case 'withCharacterCount':
      return `<div className="grid w-full gap-1.5">
  <Label htmlFor="charCount">Your message</Label>
  <Textarea
    id="charCount"
    maxLength={${maxLength}}
    placeholder="Type something..."
    className="${resizeClass}"
  />
  <p className="text-sm text-slate-500">
    {value.length}/${maxLength} characters
  </p>
</div>`;

    case 'autoResize':
      return `<Textarea
  placeholder="This textarea grows as you type..."
  onChange={(e) => {
    e.target.style.height = "auto";
    e.target.style.height = \`\${e.target.scrollHeight}px\`;
  }}
  style={{ overflow: "hidden" }}
  className="${resizeClass}"
/>`;

    case 'withLabel':
      return `<div className="grid w-full gap-1.5">
  <Label htmlFor="message">Your message</Label>
  <Textarea 
    id="message" 
    placeholder="${placeholder}"
    aria-describedby="message-desc"
    className="${resizeClass}" 
  />
  <p id="message-desc" className="text-sm text-slate-500">
    Please keep your message concise and relevant.
  </p>
</div>`;

    default:
      return `<Textarea placeholder="${placeholder}" ${disabled ? 'disabled ' : ''}${rows !== 4 ? `rows={${rows}} ` : ''}className="${resizeClass}" />`;
  }
};