const fs = require('fs');
const path = require('path');

const assets = [
  { from: 'explorer/lucide-explorer.html', to: 'dist/explorer/lucide-explorer.html' },
  { from: 'src/lucide-icons-data.json', to: 'dist/src/lucide-icons-data.json' }
];

assets.forEach(({ from, to }) => {
  const dir = path.dirname(to);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.copyFileSync(from, to);
});

console.log('✅ Assets copied to dist');
