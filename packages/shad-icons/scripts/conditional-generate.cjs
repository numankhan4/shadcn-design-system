const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const configPath = path.join(__dirname, '..', 'icon-generation.config.json');

try {
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  
  if (config.generateIcons === 'yes') {
    console.log('✅ Icon generation flag is enabled. Generating icons...');
    execSync('pnpm run generate:lucide-icons', { stdio: 'inherit' });
  } else {
    console.log('⏭️  Icon generation flag is disabled. Skipping icon generation.');
  }
} catch (error) {
  console.error('❌ Error reading config or generating icons:', error.message);
  process.exit(1);
}
