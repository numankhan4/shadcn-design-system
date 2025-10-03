/**
 * Figma API integration to fetch design tokens
 * Requires FIGMA_TOKEN and FIGMA_FILE_ID environment variables
 */

const fetch = require('node-fetch');

async function fetchFigmaTokens() {
  const FIGMA_TOKEN = process.env.FIGMA_TOKEN;
  const FIGMA_FILE_ID = process.env.FIGMA_FILE_ID;
  
  if (!FIGMA_TOKEN || !FIGMA_FILE_ID) {
    throw new Error('Missing FIGMA_TOKEN or FIGMA_FILE_ID environment variables');
  }

  const response = await fetch(`https://api.figma.com/v1/files/${FIGMA_FILE_ID}/variables/local`, {
    headers: {
      'X-Figma-Token': FIGMA_TOKEN
    }
  });

  const data = await response.json();
  
  // Process Figma variables and convert to your format
  return processVariables(data.meta.variables);
}

function processVariables(variables) {
  const tokens = {};
  
  Object.values(variables).forEach(variable => {
    if (variable.resolvedType === 'COLOR') {
      // Convert Figma color to your format
      tokens[`--${variable.name.toLowerCase().replace(/\s+/g, '-')}`] = 
        convertFigmaColorToHSL(variable.valuesByMode);
    }
  });
  
  return tokens;
}

module.exports = { fetchFigmaTokens };