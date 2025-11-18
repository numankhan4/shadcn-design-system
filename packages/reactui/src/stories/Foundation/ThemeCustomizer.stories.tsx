import type { Meta, StoryObj } from '@storybook/react';
import ThemeCustomizer from '../../components/customizer';
import { SettingsProvider } from '../../contexts/settingsContext';


const meta: Meta<typeof ThemeCustomizer> = {
    title: 'Foundation/ThemeCustomizer',
    component: ThemeCustomizer,
    decorators: [
        (Story) => {
            return <SettingsProvider mode='dark'>
                <Story />
            </SettingsProvider>

        }
    ],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: `
The ThemeCustomizer component provides a comprehensive interface for real-time theme customization. 
It includes a guided tour and a side panel with controls for colors, typography, shadows, and more.

## Features
- **Interactive Tour**: First-time users get a guided introduction to the theme customizer
- **Real-time Preview**: See changes instantly as you adjust theme variables
- **Export Options**: Generate CSS variables or import statements for your theme
- **Preset Themes**: Choose from predefined theme combinations
- **Advanced Controls**: Fine-tune colors, typography, spacing, shadows, and borders

## Usage
Click the palette button to open the theme customizer. The tour will automatically start for new users.
        `
            }
        },
        // Visual testing configuration
        visualTest: {
            disable: false,
            viewport: {
                width: 1280,
                height: 720,
            },
            threshold: 0.02, // Allow 2% visual difference due to dynamic content
        },
    },
    tags: ['autodocs'],
    argTypes: {},

};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        docs: {
            description: {
                story: `
The default ThemeCustomizer with all features enabled. 

**Try it out:**
1. Click the palette button to open the customizer
2. If it's your first time, you'll see a guided tour
3. Experiment with different colors, fonts, and settings
4. Watch how the demo content changes in real-time
5. Use the export options to get the CSS for your customizations
        `
            }
        }
    },
    render: () => {

        return <ThemeCustomizer />
    }
};
