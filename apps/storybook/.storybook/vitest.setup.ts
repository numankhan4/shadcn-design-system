import { beforeAll } from 'vitest';
import { setProjectAnnotations } from '@storybook/react';
import * as projectAnnotations from './preview';

// Set up Storybook project annotations for testing
const project = setProjectAnnotations([projectAnnotations]);

// Initialize Storybook before all tests
beforeAll(project.beforeAll);
