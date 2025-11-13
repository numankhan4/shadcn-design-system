import fs from 'fs-extra';
import fetch from 'node-fetch';
import path from 'path';

const REGISTRY_URL = 'https://artifacts-local.i2cinc.com/repository/dd-npm-private/@c4/component-variants';
const LOCAL_REGISTRY_PATH = './node_modules/@c4/component-variants/registry.json';
const DEV_REGISTRY_PATH = './packages/component-variants/registry.json';

export async function fetchRegistry() {
  try {
    // Try to load from local development first (for testing)
    if (await fs.pathExists(DEV_REGISTRY_PATH)) {
      console.log('Using local development registry...');
      return await fs.readJson(DEV_REGISTRY_PATH);
    }
    
    // Try to load from local installation (recommended for private registries)
    if (await fs.pathExists(LOCAL_REGISTRY_PATH)) {
      console.log('Using locally installed registry...');
      return await fs.readJson(LOCAL_REGISTRY_PATH);
    }
    
    // For private registries, we recommend installing the package locally
    console.log('⚠️  Registry not found locally.');
    console.log('📦 For private registries, please install the component-variants package:');
    console.log('   npm install @c4/component-variants');
    console.log('');
    
    throw new Error('Registry not accessible. Please install @c4/component-variants locally.');
    
  } catch (error) {
    if (error instanceof Error && error.message.includes('Registry not accessible')) {
      throw error;
    }
    throw new Error(`Unable to fetch component registry: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}