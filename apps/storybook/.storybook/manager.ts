import { addons } from 'storybook/manager-api';
import yourTheme from './YourTheme';
import './manager-tokens.css';

addons.setConfig({
  theme: yourTheme,
});