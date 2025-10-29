#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execSync } = require('child_process');

const assetsFolder = path.join(__dirname, '../customLucidIcons');  // adjust path
const fileToCheck = path.join(assetsFolder, 'index.ts');  // something you expect

function askQuestion(query) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    rl.question(query, ans => {
      rl.close();
      resolve(ans.trim().toLowerCase());
    });
  });
}

(async () => {
  let ask = false;
  if (fs.existsSync(fileToCheck)) {
    // assets exist → ask user
    ask = true;
  }

  if (ask) {
    const answer = await askQuestion('Assets already exist. Download again? (Y/n) ');
    if (answer === 'y' || answer === '') {
      console.log('Downloading assets …');
      execSync('pnpm run generate:lucide', { stdio: 'inherit' });
    } else {
      console.log('Skipping assets download.');
    }
  } else {
    // assets folder or file does not exist → automatically download
    console.log('Assets not found; downloading assets …');
    execSync('pnpm run generate:lucide', { stdio: 'inherit' });
  }

  console.log('Running core build …');
//   execSync('pnpm run build:core', { stdio: 'inherit' });
})();
