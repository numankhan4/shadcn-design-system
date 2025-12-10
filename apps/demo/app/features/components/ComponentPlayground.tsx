'use client';

import React, {useState} from 'react';
import {
    Button, Input, Label, Switch, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, InputOTP,
    Alert,
    AlertDialog,
    Avatar,
    Accordion,
    DropdownMenu,
    Checkbox,
    ContextMenu,
    Badge,
    Card,
    Pagination,
    RadioGroup,
    Tabs,
    Table,
    FABRoot,
    FABTrigger,
    FABMenu,
    FABItem,
    FABLabel,
    FABBadge
} from '@c4/reactui';
import dynamic from 'next/dynamic';
import {InteractiveTextarea} from "@/app/features/components/InteractiveTextarea/InteractiveTextarea";
import {InteractiveDialog} from "@/app/features/components/InteractiveDialog/InteractiveDialog";
import {InteractiveCalendar} from "@/app/features/components/InteractiveCalendar/InteractiveCalendar";
import {InteractiveCombobox} from "@/app/features/components/InteractiveCombobox/InteractiveCombobox";
import {InteractiveMenubar} from "@/app/features/components/InteractiveMenubar/InteractiveMenubar";
import {InteractiveSpinner} from "@/app/features/components/InteractiveSpinner/InteractiveSpinner";
import {InteractiveSelect} from "@/app/features/components/InteractiveSelect/InteractiveSelect";
import {InteractiveCard} from "@/app/features/components/InteractiveCard/InteractiveCard";
import {InteractiveBadge} from "@/app/features/components/InteractiveBadge/InteractiveBadge";
import {InteractiveContextMenu} from "@/app/features/components/InteractiveContextMenu/InteractiveContextMenu";
import {InteractiveCheckbox} from "@/app/features/components/InteractiveCheckbox/InteractiveCheckbox";
import {InteractiveDropdownMenu} from "@/app/features/components/InteractiveDropdownMenu/InteractiveDropdownMenu";
import {InteractiveAccordion} from "@/app/features/components/InteractiveAccordion/InteractiveAccordion";
import {InteractiveAvatarGroup} from "@/app/features/components/InteractiveAvatarGroup/InteractiveAvatarGroup";
import {InteractiveAvatar} from "@/app/features/components/InteractiveAvatar/InteractiveAvatar";
import {InteractiveAlertDialog} from "@/app/features/components/InteractiveAlertDialog/InteractiveAlertDialog";
import {InteractiveInputOTP} from "@/app/features/components/InteractiveInputOTP/InteractiveInputOTP";
import {generateComponentCode} from "@/app/utils/helpers";
import {CodeBlock} from "@/app/ui";
import {generateDropdownMenuCode} from "@/app/features/components/InteractiveDropdownMenu/generateDropdownMenuCode";
import {generateAccordionCode} from "@/app/features/components/InteractiveAccordion/generateAccordionCode";
import {generateCheckboxCode} from "@/app/features/components/InteractiveCheckbox/generateCheckboxCode";
import {generateContextMenuCode} from "@/app/features/components/InteractiveContextMenu/generateContextMenuCode";
import {generateBadgeCode} from "@/app/features/components/InteractiveBadge/generateBadgeCode";
import {generateCardCode} from "@/app/features/components/InteractiveCard/generateCardCode";
import {generateSelectCode} from "@/app/features/components/InteractiveSelect/generateSelectCode";
import {generateTextareaCode} from "@/app/features/components/InteractiveTextarea/generateTextareaCode";
import {generateDialogCode} from "@/app/features/components/InteractiveDialog/generateDialogCode";
import {generateComboboxCode} from "@/app/features/components/InteractiveCombobox/generateComboboxCode";
import {generateMenubarCode} from "@/app/features/components/InteractiveMenubar/generateMenubarCode";
import {generatePaginationCode} from "@/app/features/components/InteractivePagination/generatePaginationCode";
import {generateCalendarCode} from "@/app/features/components/InteractiveCalendar/generateCalendarCode";
import {generateTabsCode} from "@/app/features/components/InteractiveTabs/generateTabsCode";
import {generateRadioGroupCode} from "@/app/features/components/InteractiveRadioGroup/generateRadioGroupCode";
import {generateSpinnerCode} from "@/app/features/components/InteractiveSpinner/generateSpinnerCode";
import {
    interactiveAvatarGroupCodeString
} from "@/app/features/components/InteractiveAvatarGroup/InteractiveAvatarGroupCodeString";
import {interactiveAvatarCodeString} from "@/app/features/components/InteractiveAvatar/InteractiveAvatarCodeString";
import {
    interactiveAlertDialogCodeString
} from "@/app/features/components/InteractiveAlertDialog/InteractiveAlertDialogCodeString";
import {
    interactiveInputOTPCodeString
} from "@/app/features/components/InteractiveInputOTP/InteractiveInputOTPCodeString";
import {InteractiveTabs} from "@/app/features/components/InteractiveTabs/InteractiveTabs";
import {InteractiveRadioGroup} from "@/app/features/components/InteractiveRadioGroup/InteractiveRadioGroup";
import {InteractivePagination} from "@/app/features/components/InteractivePagination/InteractivePagination";
import {InteractiveTable} from "@/app/features/components/InteractiveTable/InteractiveTable";
import {generateTableCode} from "@/app/features/components/InteractiveTable/generateTableCode";
import {InteractiveSignature} from "@/app/features/components/InteractiveSignature/InteractiveSignature";
import {generateSignatureCode} from "@/app/features/components/InteractiveSignature/generateSignatureCode";
import {InteractiveFAB} from "@/app/features/components/InteractiveFAB/InteractiveFAB";
import {generateFABCode} from "@/app/features/components/InteractiveFAB/generateFABCode";
import {InteractivePaymentCard} from "@/app/features/components/InteractivePaymentCard/InteractivePaymentCard";
import {generatePaymentCardCode} from "@/app/features/components/InteractivePaymentCard/generatePaymentCardCode";
import {InteractiveCopyButton} from "@/app/features/components/InteractiveCopyButton/InteractiveCopyButton";
import {generateCopyButtonCode} from "@/app/features/components/InteractiveCopyButton/generateCopyButtonCode";

const DynamicInteractiveCombobox = dynamic(
    () => import('./InteractiveCombobox/InteractiveCombobox').then(mod => ({default: mod.InteractiveCombobox})),
    {
        ssr: false,
        loading: () => <div className="animate-pulse bg-gray-200 h-20 rounded"></div>
    }
);

interface PropControl {
    name: string;
    type: 'string' | 'boolean' | 'select' | 'number';
    defaultValue?: any;
    options?: string[];
    description?: string;
}

interface PlaygroundConfig {
    name: string;
    component: React.ComponentType<any>;
    props: PropControl[];
    children?: boolean;
    defaultChildren?: React.ReactNode;
}

const playgroundConfigs: PlaygroundConfig[] = [
    {
        name: 'Button',
        component: Button,
        children: true,
        defaultChildren: 'Click me',
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
                defaultValue: 'default',
                description: 'Visual style of the button'
            },
            {
                name: 'size',
                type: 'select',
                options: ['default', 'sm', 'lg', 'icon'],
                defaultValue: 'default',
                description: 'Size of the button'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the button is disabled'
            }
        ]
    },
    {
        name: 'Input',
        component: Input,
        props: [
            {
                name: 'placeholder',
                type: 'string',
                defaultValue: 'Enter text...',
                description: 'Placeholder text'
            },
            {
                name: 'type',
                type: 'select',
                options: ['text', 'email', 'password', 'number', 'search', 'url'],
                defaultValue: 'text',
                description: 'Input type'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the input is disabled'
            }
        ]
    },
    {
        name: 'InputOTP',
        component: InputOTP,
        props: [
            {
                name: 'maxLength',
                type: 'number',
                defaultValue: 6,
                description: 'Number of OTP input fields'
            },
            {
                name: 'pattern',
                type: 'select',
                options: ['digit', 'chars', 'alphanumeric'],
                defaultValue: 'digit',
                description: 'Pattern for OTP input'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the InputOTP is disabled'
            },
        ]
    },
    {
        name: 'Alert',
        component: Alert,
        children: true,
        defaultChildren: 'This is an alert message',
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'destructive'],
                defaultValue: 'default',
                description: 'Visual style of the alert'
            }
        ]
    },
    {
        name: 'AlertDialog',
        component: AlertDialog,
        children: true,
        defaultChildren: 'Delete Account',
        props: [
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the trigger button is disabled'
            }
        ]
    },
    {
        name: 'Avatar',
        component: Avatar,
        children: true,
        defaultChildren: 'CN',
        props: [
            {
                name: 'size',
                type: 'select',
                options: ['xs', 'sm', 'md', 'lg', 'xl'],
                defaultValue: 'md',
                description: 'Size of the avatar'
            }
        ]
    },
    {
        name: 'AvatarGroup',
        component: Avatar, // We'll use a custom component but keep Avatar for type checking
        children: false,
        props: [
            {
                name: 'size',
                type: 'select',
                options: ['xs', 'sm', 'md', 'lg', 'xl'],
                defaultValue: 'md',
                description: 'Size of the avatars in the group'
            },
            {
                name: 'maxVisible',
                type: 'number',
                defaultValue: 3,
                description: 'Maximum number of avatars to show'
            },
            {
                name: 'spacing',
                type: 'select',
                options: ['none', 'xs', 'sm', 'md', 'lg'],
                defaultValue: 'sm',
                description: 'Spacing between avatars'
            }
        ]
    },
    {
        name: 'Accordion',
        component: Accordion,
        children: false,
        props: [
            {
                name: 'type',
                type: 'select',
                options: ['single', 'multiple'],
                defaultValue: 'single',
                description: 'Type of accordion'
            },
            {
                name: 'collapsible',
                type: 'boolean',
                defaultValue: true,
                description: 'Allow closing all items (single mode only)'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the accordion'
            }
        ]
    },
    {
        name: 'DropdownMenu',
        component: DropdownMenu,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'withShortcuts', 'withSubmenus', 'withRadio', 'withCheckboxes'],
                defaultValue: 'default',
                description: 'Dropdown menu variant'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the dropdown menu trigger'
            },
            // {
            //   name: 'align',
            //   type: 'select',
            //   options: ['start', 'center', 'end'],
            //   defaultValue: 'center',
            //   description: 'Alignment of the dropdown menu'
            // },
            {
                name: 'side',
                type: 'select',
                options: ['top', 'right', 'bottom', 'left'],
                defaultValue: 'bottom',
                description: 'Side where the dropdown menu opens'
            }
        ]
    },
    {
        name: 'Checkbox',
        component: Checkbox,
        children: false,
        props: [
            {
                name: 'checked',
                type: 'select',
                options: ['false', 'true', 'indeterminate'],
                defaultValue: 'false',
                description: 'The checked state of the checkbox'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the checkbox is disabled'
            },
            {
                name: 'required',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the checkbox is required for form validation'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'md', 'lg'],
                defaultValue: 'md',
                description: 'Size of the checkbox'
            },
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'destructive', 'outline'],
                defaultValue: 'default',
                description: 'Visual style variant of the checkbox'
            },
            {
                name: 'labelText',
                type: 'string',
                defaultValue: 'Checkbox label',
                description: 'Text for the checkbox label'
            },
            {
                name: 'showLabel',
                type: 'boolean',
                defaultValue: true,
                description: 'Show or hide the label'
            },
            {
                name: 'labelPosition',
                type: 'select',
                options: ['left', 'right', 'top', 'bottom'],
                defaultValue: 'right',
                description: 'Position of the label relative to checkbox'
            },
            {
                name: 'description',
                type: 'string',
                defaultValue: 'This is a checkbox description',
                description: 'Description text below the label'
            },
            {
                name: 'showDescription',
                type: 'boolean',
                defaultValue: false,
                description: 'Show or hide the description'
            }
        ]
    },
    {
        name: 'ContextMenu',
        component: ContextMenu,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'withShortcuts', 'withSubmenu', 'withCheckboxes', 'withRadioGroup'],
                defaultValue: 'default',
                description: 'The variant of the context menu'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the context menu is disabled'
            },
            // {
            //   name: 'triggerWidth',
            //   type: 'select',
            //   options: ['w-[200px]', 'w-[300px]', 'w-[400px]'],
            //   defaultValue: 'w-[300px]',
            //   description: 'Width of the trigger area'
            // },
            // {
            //   name: 'triggerHeight',
            //   type: 'select',
            //   options: ['h-[100px]', 'h-[150px]', 'h-[200px]'],
            //   defaultValue: 'h-[150px]',
            //   description: 'Height of the trigger area'
            // },
            // {
            //   name: 'contentWidth',
            //   type: 'select',
            //   options: ['w-32', 'w-48', 'w-64'],
            //   defaultValue: 'w-32',
            //   description: 'Width of the context menu content'
            // }
        ]
    },
    {
        name: 'Badge',
        component: Badge,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'secondary', 'destructive', 'outline'],
                defaultValue: 'default',
                description: 'Visual style variant for different contexts'
            },
            {
                name: 'text',
                type: 'string',
                defaultValue: 'Badge',
                description: 'Badge content text'
            },
            {
                name: 'showIcon',
                type: 'boolean',
                defaultValue: false,
                description: 'Show icon in badge'
            },
            {
                name: 'iconPosition',
                type: 'select',
                options: ['left', 'right'],
                defaultValue: 'left',
                description: 'Position of the icon relative to text'
            },
            {
                name: 'isClickable',
                type: 'boolean',
                defaultValue: false,
                description: 'Make badge clickable'
            },
            {
                name: 'isDismissible',
                type: 'boolean',
                defaultValue: false,
                description: 'Add dismiss button to badge'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'default', 'lg'],
                defaultValue: 'default',
                description: 'Size of the badge'
            },
            {
                name: 'shape',
                type: 'select',
                options: ['default', 'pill', 'square', 'rounded'],
                defaultValue: 'default',
                description: 'Shape of the badge'
            }
        ]
    },
    {
        name: 'Card',
        component: Card,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['basic', 'form', 'stats', 'product'],
                defaultValue: 'basic',
                description: 'Card variant with different layouts and content'
            },
            {
                name: 'showHeader',
                type: 'boolean',
                defaultValue: true,
                description: 'Show card header section'
            },
            {
                name: 'showFooter',
                type: 'boolean',
                defaultValue: true,
                description: 'Show card footer section'
            },
            {
                name: 'showDescription',
                type: 'boolean',
                defaultValue: true,
                description: 'Show card description in header'
            },
            {
                name: 'showIcon',
                type: 'boolean',
                defaultValue: false,
                description: 'Show icon in card header'
            },
            {
                name: 'cardTitle',
                type: 'string',
                defaultValue: 'Card Title',
                description: 'Title text for the card'
            },
            {
                name: 'cardDescription',
                type: 'string',
                defaultValue: 'This is a card description.',
                description: 'Description text for the card'
            },
            {
                name: 'cardContent',
                type: 'string',
                defaultValue: 'Card content goes here. You can put text, images, forms, or any custom elements.',
                description: 'Main content text for the card'
            }
        ]
    },
    {
        name: 'Select',
        component: InteractiveSelect,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['basic', 'withGroups', 'withIcons', 'withLabels', 'multiGroup'],
                defaultValue: 'basic',
                description: 'Select variant with different content types and layouts'
            },
            {
                name: 'placeholder',
                type: 'string',
                defaultValue: 'Select an option',
                description: 'Placeholder text displayed when no option is selected'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the select component'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'default'],
                defaultValue: 'default',
                description: 'Size of the select trigger'
            },
            // {
            //   name: 'width',
            //   type: 'select',
            //   options: ['auto', 'full', 'fixed'],
            //   defaultValue: 'auto',
            //   description: 'Width behavior of the select'
            // },
            // {
            //   name: 'position',
            //   type: 'select',
            //   options: ['item-aligned', 'popper'],
            //   defaultValue: 'item-aligned',
            //   description: 'Positioning strategy for the dropdown'
            // },
            // {
            //   name: 'align',
            //   type: 'select',
            //   options: ['start', 'center', 'end'],
            //   defaultValue: 'center',
            //   description: 'Alignment of the dropdown content'
            // },
            // {
            //   name: 'defaultValue',
            //   type: 'string',
            //   defaultValue: '',
            //   description: 'Default selected value'
            // }
        ]
    },
    {
        name: 'Textarea',
        component: InteractiveTextarea,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'disabled', 'withError', 'withCharacterCount', 'autoResize', 'withLabel'],
                defaultValue: 'default',
                description: 'Textarea variant with different behaviors and styling'
            },
            {
                name: 'placeholder',
                type: 'string',
                defaultValue: 'Type your message here.',
                description: 'Placeholder text displayed when textarea is empty'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the textarea component'
            },
            {
                name: 'rows',
                type: 'number',
                defaultValue: 4,
                description: 'Number of visible text lines'
            },
            {
                name: 'maxLength',
                type: 'number',
                defaultValue: 100,
                description: 'Maximum character count (used with withCharacterCount variant)'
            },
            {
                name: 'resize',
                type: 'select',
                options: ['none', 'vertical', 'horizontal', 'both'],
                defaultValue: 'vertical',
                description: 'Resize behavior of the textarea'
            }
        ]
    },
    {
        name: 'Dialog',
        component: InteractiveDialog,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'form', 'confirmation'],
                defaultValue: 'default',
                description: 'Dialog variant with different content and use cases'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'md', 'lg'],
                defaultValue: 'md',
                description: 'Maximum width of the dialog content'
            },
            {
                name: 'hasCloseButton',
                type: 'boolean',
                defaultValue: true,
                description: 'Show close button in dialog header'
            },
            // {
            //   name: 'className',
            //   type: 'string',
            //   defaultValue: '',
            //   description: 'Additional CSS classes for dialog content'
            // }
        ]
    },
    {
        name: 'Calendar',
        component: InteractiveCalendar,
        children: false,
        props: [
            {
                name: 'mode',
                type: 'select',
                options: ['single', 'multiple', 'range'],
                defaultValue: 'single',
                description: 'Calendar selection mode'
            },
            {
                name: 'captionLayout',
                type: 'select',
                options: ['label', 'dropdown'],
                defaultValue: 'label',
                description: 'Layout style for the calendar caption/header'
            },
            {
                name: 'numberOfMonths',
                type: 'number',
                defaultValue: 1,
                description: 'Number of months to display simultaneously'
            },
            {
                name: 'showOutsideDays',
                type: 'boolean',
                defaultValue: true,
                description: 'Show days outside the current month'
            },
            {
                name: 'fixedWeeks',
                type: 'boolean',
                defaultValue: false,
                description: 'Always show 6 weeks in the calendar'
            },
            {
                name: 'showWeekNumber',
                type: 'boolean',
                defaultValue: false,
                description: 'Display week numbers'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the entire calendar'
            },
            {
                name: 'weekStartsOn',
                type: 'select',
                options: ['0', '1', '2', '3', '4', '5', '6'],
                defaultValue: '0',
                description: 'Day of the week to start on (0=Sunday, 1=Monday, etc.)'
            },
            // {
            //   name: 'className',
            //   type: 'string',
            //   defaultValue: '',
            //   description: 'Additional CSS classes for calendar styling'
            // }
        ]
    },
    {
        name: 'Combobox',
        component: InteractiveCombobox,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['basic', 'popover', 'wide'],
                defaultValue: 'basic',
                description: 'Visual variant of the combobox with different layouts'
            },
            {
                name: 'dataType',
                type: 'select',
                options: ['frameworks', 'statuses', 'libraries'],
                defaultValue: 'frameworks',
                description: 'Data type to display in the combobox options'
            },
            {
                name: 'placeholder',
                type: 'string',
                defaultValue: 'Select option...',
                description: 'Placeholder text when no option is selected'
            },
            {
                name: 'searchPlaceholder',
                type: 'string',
                defaultValue: 'Search...',
                description: 'Placeholder text for the search input'
            },
            {
                name: 'emptyText',
                type: 'string',
                defaultValue: 'No results found.',
                description: 'Message shown when no options match the search'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Whether the combobox is disabled'
            }
        ]
    },
    {
        name: 'Menubar',
        component: InteractiveMenubar,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'simple', 'full'],
                defaultValue: 'default',
                description: 'Menu structure complexity and content'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'md', 'lg'],
                defaultValue: 'md',
                description: 'Size of the menubar and menu items'
            },
            {
                name: 'showShortcuts',
                type: 'boolean',
                defaultValue: true,
                description: 'Show keyboard shortcuts in menu items'
            },
            {
                name: 'showSeparators',
                type: 'boolean',
                defaultValue: true,
                description: 'Show separators between menu sections'
            },
            {
                name: 'enableCheckboxes',
                type: 'boolean',
                defaultValue: true,
                description: 'Include checkbox menu items in View menu'
            },
            {
                name: 'enableRadioGroups',
                type: 'boolean',
                defaultValue: true,
                description: 'Include radio button groups in Tools menu'
            },
            {
                name: 'enableSubmenus',
                type: 'boolean',
                defaultValue: true,
                description: 'Include nested submenus (Export submenu)'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable all menu items and triggers'
            }
        ]
    },
    {
        name: 'Pagination',
        component: Pagination,
        children: false,
        props: [
            {
                name: 'totalPages',
                type: 'number',
                defaultValue: 8,
                description: 'Total number of pages'
            },
            {
                name: 'currentPage',
                type: 'number',
                defaultValue: 2,
                description: 'Current active page'
            },
            {
                name: 'showEllipsis',
                type: 'boolean',
                defaultValue: true,
                description: 'Show ellipsis for skipped pages'
            }
        ]
    },
    {
        name: 'Spinner',
        component: InteractiveSpinner,
        children: false,
        props: [
            {
                name: 'className',
                type: 'string',
                defaultValue: 'size-6',
                description: 'Tailwind classes for size (e.g. "size-8")'
            },
            {
                name: 'label',
                type: 'string',
                defaultValue: '',
                description: 'Optional label to display next to spinner'
            }
        ]
    },
    {
        name: 'RadioGroup',
        component: RadioGroup,
        children: false,
        props: [
            {
                name: 'options',
                type: 'select',
                defaultValue: [
                    {value: 'option-1', label: 'Option 1'},
                    {value: 'option-2', label: 'Option 2'},
                    {value: 'option-3', label: 'Option 3'}
                ],
                description: 'Array of radio options',
            },
            {
                name: 'defaultValue',
                type: 'string',
                defaultValue: 'option-1',
                description: 'The default selected value'
            },
            // {
            //   name: 'orientation',
            //   type: 'select',
            //   options: ['vertical', 'horizontal'],
            //   defaultValue: 'vertical',
            //   description: 'Layout orientation'
            // }
        ]
    },
    {
        name: 'Tabs',
        component: Tabs,
        children: false,
        props: [
            {
                name: 'defaultValue',
                type: 'string',
                defaultValue: 'account',
                description: 'The value of the tab to select by default'
            },
            {
                name: 'className',
                type: 'string',
                defaultValue: 'w-96',
                description: 'Custom classes for the Tabs container'
            }
        ]
    },
    {
        name: 'Table',
        component: Table,
        children: false,
        props: [
            {
                name: 'className',
                type: 'string',
                defaultValue: 'w-full',
                description: 'Custom Tailwind classes for Table container'
            }
            // You can add more props if your Table supports them
        ]
    },
    {
        name: 'Signature',
        component: InteractiveSignature,
        children: false,
        props: [
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the entire component'
            },
            // {
            //     name: 'defaultMode',
            //     type: 'select',
            //     defaultValue: 'draw',
            //     options: ['draw', 'upload'],
            //     description: 'Default signature input mode'
            // },
            {
                name: 'showTabs',
                type: 'boolean',
                defaultValue: true,
                description: 'Show mode switcher tabs'
            },
            {
                name: 'showColorPicker',
                type: 'boolean',
                defaultValue: true,
                description: 'Show color picker in toolbar'
            },
            {
                name: 'showStrokeWidth',
                type: 'boolean',
                defaultValue: true,
                description: 'Show stroke width selector in toolbar'
            },
            {
                name: 'showUndo',
                type: 'boolean',
                defaultValue: true,
                description: 'Show undo button in toolbar'
            },
            {
                name: 'showRedo',
                type: 'boolean',
                defaultValue: true,
                description: 'Show redo button in toolbar'
            },
            {
                name: 'showClear',
                type: 'boolean',
                defaultValue: true,
                description: 'Show clear button in toolbar'
            },
            {
                name: 'showDownload',
                type: 'boolean',
                defaultValue: true,
                description: 'Show download button in toolbar'
            },
            {
                name: 'width',
                type: 'number',
                defaultValue: 460,
                description: 'Canvas width in pixels'
            },
            {
                name: 'height',
                type: 'number',
                defaultValue: 300,
                description: 'Canvas height in pixels'
            },
            // {
            //     name: 'defaultStrokeColor',
            //     type: 'string',
            //     defaultValue: '#1F2937',
            //     description: 'Default stroke color'
            // },
            // {
            //     name: 'defaultStrokeWidth',
            //     type: 'number',
            //     defaultValue: 2,
            //     description: 'Default stroke width'
            // }
        ]
    },
    {
        name: 'PaymentCard',
        component: InteractivePaymentCard,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['horizontal', 'vertical'],
                defaultValue: 'horizontal',
                description: 'Card layout orientation'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'md', 'lg', 'xl'],
                defaultValue: 'md',
                description: 'Card size'
            },
            {
                name: 'cardMaskType',
                type: 'select',
                options: ['full', 'partial', 'last-four', 'custom', 'cvv', 'none'],
                defaultValue: 'partial',
                description: 'Card number masking type'
            },
            {
                name: 'cardStatus',
                type: 'select',
                options: ['success', 'warning', 'error', 'info', 'default'],
                defaultValue: 'success',
                description: 'Card status variant'
            },
            {
                name: 'maskCVV',
                type: 'boolean',
                defaultValue: false,
                description: 'Mask CVV number'
            },
            {
                name: 'maskValidity',
                type: 'boolean',
                defaultValue: false,
                description: 'Mask expiry date'
            },
            {
                name: 'hideStatus',
                type: 'boolean',
                defaultValue: false,
                description: 'Hide status badge'
            },
            {
                name: 'hideLogo',
                type: 'boolean',
                defaultValue: false,
                description: 'Hide brand logo'
            },
            {
                name: 'cardColor',
                type: 'string',
                defaultValue: 'bg-gradient-to-br from-blue-600 to-purple-600',
                description: 'Tailwind background color class'
            }
        ]
    },
    {
        name: 'CopyButton',
        component: InteractiveCopyButton,
        children: false,
        props: [
            {
                name: 'textToCopy',
                type: 'string',
                defaultValue: 'npm install @c4/reactui',
                description: 'Text to copy to clipboard'
            },
            {
                name: 'label',
                type: 'string',
                defaultValue: 'Copy',
                description: 'Button label text'
            },
            {
                name: 'copiedLabel',
                type: 'string',
                defaultValue: 'Copied',
                description: 'Label when copied'
            },
            {
                name: 'size',
                type: 'select',
                options: ['xs', 'sm', 'md', 'lg'],
                defaultValue: 'md',
                description: 'Size variant'
            },
            {
                name: 'variant',
                type: 'select',
                options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
                defaultValue: 'secondary',
                description: 'Button variant style'
            },
            {
                name: 'iconPosition',
                type: 'select',
                options: ['start', 'end'],
                defaultValue: 'end',
                description: 'Icon position'
            },
            {
                name: 'gap',
                type: 'select',
                options: ['none', 'sm', 'md', 'lg'],
                defaultValue: '',
                description: 'Gap between icon and label'
            },
            {
                name: 'iconColor',
                type: 'string',
                defaultValue: '',
                description: 'Custom icon color (e.g., text-blue-500)'
            },
            {
                name: 'textColor',
                type: 'string',
                defaultValue: '',
                description: 'Custom text color (e.g., text-gray-700)'
            },
            {
                name: 'copiedDuration',
                type: 'number',
                defaultValue: 2000,
                description: 'Duration to show "Copied" state (ms)'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable the button'
            }
        ]
    },
    {
        name: 'FAB',
        component: FABRoot,
        children: false,
        props: [
            {
                name: 'variant',
                type: 'select',
                options: ['primary', 'secondary', 'success', 'warning', 'destructive', 'outline', 'ghost'],
                defaultValue: 'primary',
                description: 'Color variant of the FAB'
            },
            {
                name: 'size',
                type: 'select',
                options: ['sm', 'md', 'lg', 'xl'],
                defaultValue: 'md',
                description: 'Size of the FAB button'
            },
            {
                name: 'shape',
                type: 'select',
                options: ['circle', 'square', 'pill'],
                defaultValue: 'circle',
                description: 'Shape of the FAB button'
            },
            {
                name: 'position',
                type: 'select',
                options: ['bottom-right', 'bottom-left', 'top-right', 'top-left', 'bottom-center', 'top-center'],
                defaultValue: 'bottom-right',
                description: 'Position on screen'
            },
            {
                name: 'menuDirection',
                type: 'select',
                options: ['up', 'down', 'left', 'right'],
                defaultValue: 'up',
                description: 'Direction menu expands'
            },
            {
                name: 'icon',
                type: 'select',
                options: ['Plus', 'Edit', 'Heart', 'Share2', 'Settings', 'MessageSquare', 'Mail', 'Phone', 'Camera', 'Zap'],
                defaultValue: 'Plus',
                description: 'Icon displayed on FAB trigger'
            },
            {
                name: 'showBadge',
                type: 'boolean',
                defaultValue: false,
                description: 'Show notification badge'
            },
            {
                name: 'badgeCount',
                type: 'number',
                defaultValue: 5,
                description: 'Badge notification count'
            },
            {
                name: 'showMenu',
                type: 'boolean',
                defaultValue: true,
                description: 'Show menu with action items'
            },
            {
                name: 'animation',
                type: 'select',
                options: ['scale', 'slide', 'fade'],
                defaultValue: 'scale',
                description: 'Menu animation type'
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: false,
                description: 'Disable all interactions'
            },
            {
                name: 'showBackdrop',
                type: 'boolean',
                defaultValue: true,
                description: 'Show backdrop when menu is open'
            },
            {
                name: 'menuItemCount',
                type: 'number',
                defaultValue: 3,
                description: 'Number of menu items (1-6)'
            }
        ]
    },
];

export function ComponentPlayground() {
    const [selectedConfig, setSelectedConfig] = useState<PlaygroundConfig>(playgroundConfigs[0]);
    const [propValues, setPropValues] = useState<Record<string, any>>(() => {
        const initialValues: Record<string, any> = {};
        playgroundConfigs[0].props.forEach(prop => {
            initialValues[prop.name] = prop.defaultValue;
        });
        return initialValues;
    });
    const [childrenText, setChildrenText] = useState<string>(
        playgroundConfigs[0].defaultChildren?.toString() || ''
    );
    const [value, setValue] = useState<string>("")
    const handleConfigChange = (configName: string) => {
        const config = playgroundConfigs.find(c => c.name === configName);
        if (config) {
            setSelectedConfig(config);
            const newPropValues: Record<string, any> = {};
            config.props.forEach(prop => {
                newPropValues[prop.name] = prop.defaultValue;
            });
            setPropValues(newPropValues);
            setChildrenText(config.defaultChildren?.toString() || '');
        }
    };

    const handlePropChange = (propName: string, value: any) => {
        setValue("")
        setPropValues(prev => ({
            ...prev,
            [propName]: value
        }));
    };

    const Component = selectedConfig.component;
    const componentCode = generateComponentCode(selectedConfig.name, propValues);

    return (
        <div className="space-y-6">
            {/* Component Selector */}
            <div>
                <Label htmlFor="component-select" className="text-sm font-medium">
                    Select Component
                </Label>
                <Select value={selectedConfig.name} onValueChange={handleConfigChange}>
                    <SelectTrigger className="w-48 mt-1">
                        <SelectValue placeholder="Select a component"/>
                    </SelectTrigger>
                    <SelectContent>
                        {playgroundConfigs.map((config) => (
                            <SelectItem key={config.name} value={config.name}>
                                {config.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                {/* Controls */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Props Controls
                        </h3>
                        <div className="space-y-4">
                            {selectedConfig.props.map((prop) => (
                                <div key={prop.name}>
                                    <Label htmlFor={`prop-${prop.name}`} className="text-sm font-medium">
                                        {prop.name}
                                    </Label>
                                    {prop.description && (
                                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                            {prop.description}
                                        </p>
                                    )}
                                    <div className="mt-2">
                                        {prop.type === 'string' && (
                                            <Input
                                                id={`prop-${prop.name}`}
                                                value={propValues[prop.name] || ''}
                                                onChange={(e) => handlePropChange(prop.name, e.target.value)}
                                                placeholder={`Enter ${prop.name}...`}
                                            />
                                        )}
                                        {prop.type === 'boolean' && (
                                            <div className="flex items-center space-x-2">
                                                <Switch
                                                    id={`prop-${prop.name}`}
                                                    checked={propValues[prop.name] || false}
                                                    onCheckedChange={(checked) => handlePropChange(prop.name, checked)}
                                                />
                                                <Label htmlFor={`prop-${prop.name}`} className="text-sm">
                                                    {propValues[prop.name] ? 'Enabled' : 'Disabled'}
                                                </Label>
                                            </div>
                                        )}
                                        {prop.type === 'number' && (
                                            <Input
                                                id={`prop-${prop.name}`}
                                                type="number"
                                                value={propValues[prop.name] ?? 0}
                                                onChange={(e) => handlePropChange(prop.name, +e.target.value)}
                                            />
                                        )}
                                        {prop.type === 'select' && prop.options && (
                                            <Select
                                                value={propValues[prop.name]}
                                                onValueChange={(value) => handlePropChange(prop.name, value)}
                                            >
                                                <SelectTrigger id={`prop-${prop.name}`}>
                                                    <SelectValue/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {prop.options.map((option) => (
                                                        <SelectItem key={option} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {selectedConfig.children && (
                                <div>
                                    <Label htmlFor="children-input" className="text-sm font-medium">
                                        Children Content
                                    </Label>
                                    <Input
                                        id="children-input"
                                        value={childrenText}
                                        onChange={(e) => setChildrenText(e.target.value)}
                                        placeholder="Enter children content..."
                                        className="mt-2"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Preview and Code */}
                <div className="space-y-6">
                    {/* Live Preview */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Live Preview
                        </h3>
                        <div
                            className="border border-gray-200 dark:border-gray-700 rounded-lg p-8 bg-white dark:bg-gray-800">
                            <div className="flex items-center justify-center">
                                {
                                    selectedConfig?.name !== "InputOTP" && selectedConfig?.name !== "AlertDialog" && selectedConfig?.name !== "Avatar" && selectedConfig?.name !== "AvatarGroup" && selectedConfig?.name !== "Accordion" && selectedConfig?.name !== "DropdownMenu" && selectedConfig?.name !== "Checkbox" && selectedConfig?.name !== "ContextMenu" && selectedConfig?.name !== "Badge" && selectedConfig?.name !== "Card" && selectedConfig?.name !== "Select" && selectedConfig?.name !== "Dialog" && selectedConfig?.name !== "Calendar" && selectedConfig?.name !== "Textarea" && selectedConfig?.name !== "Combobox" && selectedConfig?.name !== "Menubar" && selectedConfig?.name !== "Pagination" && selectedConfig?.name !== "Spinner" && selectedConfig?.name !== "RadioGroup" && selectedConfig?.name !== "Tabs" && selectedConfig?.name !== "Table" && selectedConfig?.name !== "Signature" && selectedConfig?.name !== "FAB" && selectedConfig?.name !== "PaymentCard" && selectedConfig?.name !== "CopyButton" &&
                                    <Component {...propValues}>
                                        {selectedConfig.children && childrenText}
                                    </Component>
                                }
                                {selectedConfig?.name === "InputOTP" &&
                                    <InteractiveInputOTP
                                        value={value}
                                        setValue={setValue}
                                        propValues={propValues}
                                    />
                                }
                                {selectedConfig?.name === "AlertDialog" &&
                                    <InteractiveAlertDialog
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Avatar" &&
                                    <InteractiveAvatar
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "AvatarGroup" &&
                                    <InteractiveAvatarGroup
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Accordion" &&
                                    <InteractiveAccordion
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "DropdownMenu" &&
                                    <InteractiveDropdownMenu
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Checkbox" &&
                                    <InteractiveCheckbox
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "ContextMenu" &&
                                    <InteractiveContextMenu
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Badge" &&
                                    <InteractiveBadge
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Card" &&
                                    <InteractiveCard
                                        propValues={propValues}
                                        childrenText={childrenText}
                                    />
                                }
                                {selectedConfig?.name === "Select" &&
                                    <InteractiveSelect
                                        variant={propValues.variant}
                                        placeholder={propValues.placeholder}
                                        disabled={propValues.disabled}
                                        size={propValues.size}
                                        width={propValues.width}
                                        position={propValues.position}
                                        align={propValues.align}
                                        defaultValue={propValues.defaultValue}
                                    />
                                }
                                {selectedConfig?.name === "Textarea" &&
                                    <InteractiveTextarea
                                        variant={propValues.variant}
                                        placeholder={propValues.placeholder}
                                        disabled={propValues.disabled}
                                        rows={propValues.rows}
                                        maxLength={propValues.maxLength}
                                        resize={propValues.resize}
                                    />
                                }
                                {selectedConfig?.name === "Dialog" &&
                                    <InteractiveDialog
                                        variant={propValues.variant}
                                        size={propValues.size}
                                        hasCloseButton={propValues.hasCloseButton}
                                        className={propValues.className}
                                    />
                                }
                                {selectedConfig?.name === "Combobox" &&
                                    <DynamicInteractiveCombobox
                                        variant={propValues.variant}
                                        dataType={propValues.dataType}
                                        placeholder={propValues.placeholder}
                                        searchPlaceholder={propValues.searchPlaceholder}
                                        emptyText={propValues.emptyText}
                                        disabled={propValues.disabled}
                                    />
                                }
                                {selectedConfig?.name === "Menubar" &&
                                    <InteractiveMenubar
                                        variant={propValues.variant}
                                        size={propValues.size}
                                        showShortcuts={propValues.showShortcuts}
                                        showSeparators={propValues.showSeparators}
                                        enableCheckboxes={propValues.enableCheckboxes}
                                        enableRadioGroups={propValues.enableRadioGroups}
                                        enableSubmenus={propValues.enableSubmenus}
                                        disabled={propValues.disabled}
                                    />
                                }
                                {selectedConfig?.name === "Pagination" &&
                                    <InteractivePagination
                                        totalPages={propValues.totalPages}
                                        currentPage={propValues.currentPage}
                                        showEllipsis={propValues.showEllipsis}
                                    />
                                }
                                {selectedConfig?.name === "Spinner" && (
                                    <InteractiveSpinner
                                        className={propValues.className}
                                        label={propValues.label}
                                    />
                                )}
                                {selectedConfig?.name === "RadioGroup" && (
                                    <InteractiveRadioGroup
                                        options={propValues.options}
                                        defaultValue={propValues.defaultValue}
                                        orientation={propValues.orientation}
                                    />
                                )}
                                {selectedConfig?.name === "Tabs" && (
                                    <InteractiveTabs
                                        defaultValue={propValues.defaultValue}
                                        className={propValues.className}
                                    />
                                )}
                                {selectedConfig?.name === "Calendar" &&
                                    <InteractiveCalendar
                                        mode={propValues.mode}
                                        captionLayout={propValues.captionLayout}
                                        numberOfMonths={parseInt(propValues.numberOfMonths)}
                                        showOutsideDays={propValues.showOutsideDays}
                                        fixedWeeks={propValues.fixedWeeks}
                                        showWeekNumber={propValues.showWeekNumber}
                                        disabled={propValues.disabled}
                                        weekStartsOn={parseInt(propValues.weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6}
                                        className={propValues.className}
                                    />
                                }
                                {selectedConfig?.name === "Table" &&
                                    <InteractiveTable
                                        className={propValues.className}
                                        variant={propValues.variant}
                                    />
                                }
                                {selectedConfig?.name === "Signature" &&
                                    <InteractiveSignature
                                        propValues={propValues}
                                    />
                                }
                                {selectedConfig?.name === "FAB" &&
                                    <InteractiveFAB
                                        variant={propValues.variant}
                                        size={propValues.size}
                                        shape={propValues.shape}
                                        position={propValues.position}
                                        menuDirection={propValues.menuDirection}
                                        icon={propValues.icon}
                                        showBadge={propValues.showBadge}
                                        badgeCount={propValues.badgeCount}
                                        showMenu={propValues.showMenu}
                                        animation={propValues.animation}
                                        disabled={propValues.disabled}
                                        showBackdrop={propValues.showBackdrop}
                                        menuItemCount={propValues.menuItemCount}
                                    />
                                }
                                {selectedConfig?.name === "PaymentCard" &&
                                    <InteractivePaymentCard
                                        variant={propValues.variant}
                                        size={propValues.size}
                                        cardMaskType={propValues.cardMaskType}
                                        cardStatus={propValues.cardStatus}
                                        maskCVV={propValues.maskCVV}
                                        maskValidity={propValues.maskValidity}
                                        hideStatus={propValues.hideStatus}
                                        hideLogo={propValues.hideLogo}
                                        cardColor={propValues.cardColor}
                                    />
                                }
                                {selectedConfig?.name === "CopyButton" &&
                                    <InteractiveCopyButton
                                        propValues={propValues}
                                    />
                                }
                            </div>
                        </div>
                    </div>

                    {/* Generated Code */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                            Generated Code
                        </h3>
                        {
                            selectedConfig.name === "InputOTP" && <CodeBlock
                                code={interactiveInputOTPCodeString({value, propValues})}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "AlertDialog" && <CodeBlock
                                code={interactiveAlertDialogCodeString({propValues, childrenText})}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Avatar" && <CodeBlock
                                code={interactiveAvatarCodeString({propValues, childrenText})}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "AvatarGroup" && <CodeBlock
                                code={interactiveAvatarGroupCodeString({propValues, childrenText})}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Accordion" && <CodeBlock
                                code={generateAccordionCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "DropdownMenu" && <CodeBlock
                                code={generateDropdownMenuCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Checkbox" && <CodeBlock
                                code={generateCheckboxCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "ContextMenu" && <CodeBlock
                                code={generateContextMenuCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Badge" && <CodeBlock
                                code={generateBadgeCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Card" && <CodeBlock
                                code={generateCardCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Select" && <CodeBlock
                                code={generateSelectCode({
                                    variant: propValues.variant,
                                    placeholder: propValues.placeholder,
                                    disabled: propValues.disabled,
                                    size: propValues.size,
                                    width: propValues.width,
                                    position: propValues.position,
                                    align: propValues.align,
                                    defaultValue: propValues.defaultValue
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Textarea" && <CodeBlock
                                code={generateTextareaCode({
                                    variant: propValues.variant,
                                    placeholder: propValues.placeholder,
                                    disabled: propValues.disabled,
                                    rows: propValues.rows,
                                    maxLength: propValues.maxLength,
                                    resize: propValues.resize
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Dialog" && <CodeBlock
                                code={generateDialogCode({
                                    variant: propValues.variant,
                                    size: propValues.size,
                                    hasCloseButton: propValues.hasCloseButton,
                                    className: propValues.className
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Combobox" && <CodeBlock
                                code={generateComboboxCode({
                                    variant: propValues.variant,
                                    dataType: propValues.dataType,
                                    placeholder: propValues.placeholder,
                                    searchPlaceholder: propValues.searchPlaceholder,
                                    emptyText: propValues.emptyText,
                                    disabled: propValues.disabled
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Menubar" && <CodeBlock
                                code={generateMenubarCode({
                                    variant: propValues.variant,
                                    size: propValues.size,
                                    showShortcuts: propValues.showShortcuts,
                                    showSeparators: propValues.showSeparators,
                                    enableCheckboxes: propValues.enableCheckboxes,
                                    enableRadioGroups: propValues.enableRadioGroups,
                                    enableSubmenus: propValues.enableSubmenus,
                                    disabled: propValues.disabled
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {selectedConfig.name === "Pagination" && (
                            <CodeBlock
                                code={generatePaginationCode({
                                    totalPages: propValues.totalPages,
                                    currentPage: propValues.currentPage,
                                    showEllipsis: propValues.showEllipsis,
                                })}
                                title="Pagination Component"
                                showCopy={true}
                            />
                        )}
                        {selectedConfig.name === "Spinner" && (
                            <CodeBlock
                                code={generateSpinnerCode({
                                    className: propValues.className,
                                    label: propValues.label,
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        )}
                        {selectedConfig.name === "RadioGroup" && (
                            <CodeBlock
                                code={generateRadioGroupCode({
                                    options: propValues.options,
                                    defaultValue: propValues.defaultValue,
                                    orientation: propValues.orientation,
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        )}
                        {selectedConfig.name === "Tabs" && (
                            <CodeBlock
                                code={generateTabsCode({
                                    defaultValue: propValues.defaultValue,
                                    className: propValues.className,
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        )}
                        {
                            selectedConfig.name === "Calendar" && <CodeBlock
                                code={generateCalendarCode({
                                    mode: propValues.mode,
                                    captionLayout: propValues.captionLayout,
                                    numberOfMonths: parseInt(propValues.numberOfMonths),
                                    showOutsideDays: propValues.showOutsideDays,
                                    fixedWeeks: propValues.fixedWeeks,
                                    showWeekNumber: propValues.showWeekNumber,
                                    disabled: propValues.disabled,
                                    weekStartsOn: parseInt(propValues.weekStartsOn) as 0 | 1 | 2 | 3 | 4 | 5 | 6,
                                    className: propValues.className
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Table" && <CodeBlock
                                code={generateTableCode({
                                    className: propValues.className,
                                    variant: propValues.variant
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "Signature" && <CodeBlock
                                code={generateSignatureCode({
                                    disabled: propValues.disabled,
                                    defaultMode: propValues.defaultMode,
                                    showTabs: propValues.showTabs,
                                    showColorPicker: propValues.showColorPicker,
                                    showStrokeWidth: propValues.showStrokeWidth,
                                    showUndo: propValues.showUndo,
                                    showRedo: propValues.showRedo,
                                    showClear: propValues.showClear,
                                    showDownload: propValues.showDownload,
                                    width: propValues.width,
                                    height: propValues.height,
                                    defaultStrokeColor: propValues.defaultStrokeColor,
                                    defaultStrokeWidth: propValues.defaultStrokeWidth
                                })}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "FAB" && <CodeBlock
                                code={generateFABCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "PaymentCard" && <CodeBlock
                                code={generatePaymentCardCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name === "CopyButton" && <CodeBlock
                                code={generateCopyButtonCode(propValues)}
                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                        {
                            selectedConfig.name !== "InputOTP" && selectedConfig.name !== "AlertDialog" && selectedConfig.name !== "Avatar" && selectedConfig.name !== "AvatarGroup" && selectedConfig.name !== "Accordion" && selectedConfig.name !== "DropdownMenu" && selectedConfig.name !== "Checkbox" && selectedConfig.name !== "ContextMenu" && selectedConfig.name !== "Badge" && selectedConfig.name !== "Card" && selectedConfig.name !== "Select" && selectedConfig.name !== "Textarea" && selectedConfig.name !== "Dialog" && selectedConfig.name !== "Calendar" && selectedConfig.name !== "Combobox" && selectedConfig.name !== "Menubar" && selectedConfig.name !== "Pagination" && selectedConfig.name !== "Spinner" && selectedConfig.name !== "RadioGroup" && selectedConfig.name !== "Tabs" && selectedConfig.name !== "Table" && selectedConfig.name !== "Signature" && selectedConfig.name !== "FAB" && selectedConfig.name !== "PaymentCard" && selectedConfig.name !== "CopyButton" && selectedConfig.name !== "Table" &&
                            <CodeBlock
                                code={selectedConfig.children && childrenText ?
                                    `<${selectedConfig.name}${Object.entries(propValues).filter(([_, value]) => value !== undefined && value !== '').map(([key, value]) =>
                                        typeof value === 'string' ? ` ${key}="${value}"` :
                                            typeof value === 'boolean' && value ? ` ${key}` :
                                                typeof value === 'boolean' && !value ? ` ${key}={false}` :
                                                    ` ${key}={${JSON.stringify(value)}}`
                                    ).join('')}>\n  ${childrenText}\n</${selectedConfig.name}>` :
                                    componentCode
                                }

                                title={`${selectedConfig.name} Component`}
                                showCopy={true}
                            />
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}