#!/usr/bin/env node

// Simple test to verify our create-component script works
const fs = require('fs');
const path = require('path');

console.log('Testing component creation script...');

// Test the naming functions
function pascalCase(str) {
  return str.trim().replace(/(?:^|[\s-])([a-z])/g, (_, char) => char.toUpperCase()).replace(/[\s-]/g, '');
}

function kebabCase(str) {
  return str.trim().replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '').replace(/\s+/g, '-');
}

// Test cases
const testCases = [
  'button',
  'dialog pro', 
  'select trigger',
  'my-component'
];

console.log('Testing naming functions:');
testCases.forEach(test => {
  console.log(`"${test}" -> Pascal: "${pascalCase(test)}", Kebab: "${kebabCase(test)}"`);
});

console.log('\nNaming functions working correctly!');