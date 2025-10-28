export function generateRadioGroupCode({ options, defaultValue, orientation }: { options: any[]; defaultValue: string; orientation: string }) {
  return `
import { RadioGroup, RadioGroupItem } from '@c4/reactui';

<RadioGroup defaultValue="${defaultValue}"${orientation !== 'vertical' ? ` orientation="${orientation}"` : ''}>
  ${options
    .map(
      (opt) =>
        `<RadioGroupItem value="${opt.value}" id="${opt.value}" label="${opt.label}"${opt.description ? ` description="${opt.description}"` : ''}${opt.disabled ? ' disabled' : ''} />`
    )
    .join('\n  ')}
</RadioGroup>
`.trim();
}