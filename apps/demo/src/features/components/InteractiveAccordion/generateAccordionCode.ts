interface GenerateAccordionCodeProps {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  disabled?: boolean;
  defaultValue?: string | string[];
}

export function generateAccordionCode({
  type = 'single',
  collapsible = true,
  disabled = false,
  defaultValue = 'item-1'
}: GenerateAccordionCodeProps = {}): string {
  const imports = `import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@c4/reactui';`;

  // Build props string
  const props: string[] = [];
  
  if (type !== 'single') {
    props.push(`type="${type}"`);
  }
  
  if (type === 'single' && collapsible !== true) {
    props.push(`collapsible={${collapsible}}`);
  }
  
  if (disabled) {
    props.push(`disabled={${disabled}}`);
  }
  
  if (type === 'single' && defaultValue !== 'item-1') {
    props.push(`defaultValue="${defaultValue}"`);
  } else if (type === 'multiple' && Array.isArray(defaultValue) && defaultValue.length > 0) {
    props.push(`defaultValue={[${defaultValue.map(v => `"${v}"`).join(', ')}]}`);
  }

  const propsString = props.length > 0 ? `\n        ${props.join('\n        ')}` : '';

  const component = `<Accordion${propsString}
        className="w-full"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern and uses proper keyboard navigation.
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it styled?</AccordionTrigger>
          <AccordionContent>
            Yes. It comes with default styles that match the design system aesthetics.
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-3">
          <AccordionTrigger>Is it animated?</AccordionTrigger>
          <AccordionContent>
            Yes. It includes smooth expand/collapse animations with CSS transitions.
          </AccordionContent>
        </AccordionItem>
      </Accordion>`;

  return `${imports}

export function AccordionExample() {
  return (
    <div className="w-full max-w-md mx-auto">
      ${component}
    </div>
  );
}`;
}