import fs from 'fs-extra';
import fetch from 'node-fetch';
import path from 'path';

// Type for npm registry package response
interface NpmPackageData {
  dist?: {
    tarball?: string;
  };
}

const REGISTRY_URL = 'https://artifacts-local.i2cinc.com/repository/dd-npm-private/@c4/component-variants';
const FALLBACK_REGISTRY_URL = 'https://registry.npmjs.org/@c4/component-variants/latest';
const LOCAL_REGISTRY_PATH = './node_modules/@c4/component-variants/registry.json';
const DEV_REGISTRY_PATH = './packages/component-variants/registry.json';

export async function fetchRegistry() {
  try {
    // Try to load from local development first (for testing)
    if (await fs.pathExists(DEV_REGISTRY_PATH)) {
      console.log('📁 Using local development registry...');
      return await fs.readJson(DEV_REGISTRY_PATH);
    }
    
    // Try to load from local installation (fastest option)
    if (await fs.pathExists(LOCAL_REGISTRY_PATH)) {
      console.log('📦 Using locally installed registry...');
      return await fs.readJson(LOCAL_REGISTRY_PATH);
    }
    
    // Try to fetch from remote registry as fallback
    console.log('🌐 Fetching registry from remote...');
    
    try {
      // First try your private Nexus registry
      const response = await fetch(`${REGISTRY_URL}/latest`);
      if (response.ok) {
        const packageData = await response.json() as NpmPackageData;
        // Extract registry from the package
        if (packageData.dist && packageData.dist.tarball) {
          // For now, return a basic structure - you'd need to implement tarball extraction
          console.log('✅ Found remote registry');
          return await fetchFromTarball(packageData.dist.tarball);
        }
      }
    } catch (remoteError) {
      console.log('⚠️  Private registry not accessible, trying public fallback...');
    }
    
    try {
      // Fallback to public registry if available
      const response = await fetch(`${FALLBACK_REGISTRY_URL}`);
      if (response.ok) {
        const packageData = await response.json() as NpmPackageData;
        if (packageData.dist?.tarball) {
          console.log('✅ Using public registry fallback');
          return await fetchFromTarball(packageData.dist.tarball);
        }
      }
    } catch (fallbackError) {
      console.log('❌ Public registry also not accessible');
    }
    
    // If all fails, provide installation instructions
    console.log('');
    console.log('⚠️  Registry not accessible remotely.');
    console.log('📦 For best performance and offline access, install the component-variants package:');
    console.log('   npm install @c4/component-variants');
    console.log('');
    console.log('🚀 Quick start: npx @c4/cli init');
    console.log('📦 Or install: npm install @c4/component-variants');
    console.log('💡 Local installation provides faster access & offline support');
    console.log('');
    
    throw new Error('Registry not accessible. Please install @c4/component-variants locally or check your network connection.');
    
  } catch (error) {
    if (error instanceof Error && error.message.includes('Registry not accessible')) {
      throw error;
    }
    throw new Error(`Unable to fetch component registry: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Helper function to extract registry from tarball (simplified)
async function fetchFromTarball(tarballUrl: string) {
  // This is a simplified version - you'd want to implement proper tarball extraction
  // For now, return a mock registry or implement full tarball parsing
  throw new Error('Remote tarball extraction not implemented yet. Please install @c4/component-variants locally.');
}