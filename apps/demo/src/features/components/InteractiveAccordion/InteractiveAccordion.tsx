import React from 'react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@c4/reactui';

interface InteractiveAccordionProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveAccordion({
  propValues = {},
  childrenText = ''
}: InteractiveAccordionProps) {
  const type = propValues.type || 'single';
  const collapsible = propValues.collapsible !== undefined ? propValues.collapsible : true;
  const disabled = propValues.disabled || false;
  const defaultValue = propValues.defaultValue || 'item-1';
  // Create proper props based on type
  const accordionProps = type === 'single' 
    ? {
        type: 'single' as const,
        collapsible,
        defaultValue: typeof defaultValue === 'string' ? defaultValue : 'item-1'
      }
    : {
        type: 'multiple' as const,
        defaultValue: Array.isArray(defaultValue) ? defaultValue : ['item-1']
      };

  return (
    <div className="w-full max-w-md mx-auto">
      <Accordion
        {...accordionProps}
        disabled={disabled}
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
      </Accordion>
    </div>
  );
}