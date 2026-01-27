// const http = require('http');
// const fs = require('fs');
// const path = require('path');
import http from 'http';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { generate404Page, generate500Page } from './error-pages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3002;
const REPORTS_DIR = path.join(__dirname, 'csp-reports');

// CSP Reporting endpoints by environment
const CSP_ENDPOINTS = {
    dev: 'https://c4-tokens-dev.mycardplace.com/csp-report',
    qa: 'https://c4-tokens-qa.mycardplace.com/csp-report',
    stg: 'https://c4-tokens-stg.mycardplace.com/csp-report',
    local: `http://localhost:${PORT}/csp-report`
};

// Use environment variable or default to local
const ENV = process.env.NODE_ENV || 'local';
const CSP_REPORT_URL = CSP_ENDPOINTS[ENV] || CSP_ENDPOINTS.local;

// Ensure CSP reports directory exists
if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
};

const server = http.createServer((req, res) => {
    // Handle CSP violation reports
    if (req.url === '/csp-report' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const report = JSON.parse(body);
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                const filename = `csp-violation-${timestamp}.json`;
                const filepath = path.join(REPORTS_DIR, filename);
                
                fs.writeFileSync(filepath, JSON.stringify(report, null, 2));
                console.log(`\n⚠️  CSP Violation reported and saved to: ${filename}`);
                
                res.writeHead(204);
                res.end();
            } catch (error) {
                console.error('Error processing CSP report:', error);
                res.writeHead(400);
                res.end();
            }
        });
        return;
    }

    let filePath = '.' + req.url;
    
    if (filePath === './') {
        filePath = './explorer/colors-explorer.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end(generate404Page(req.url), 'utf-8');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end(generate500Page(error.code), 'utf-8');
            }
        } else {
            // Generate a random nonce for this request (minimum 8 characters)
            const nonce = crypto.randomBytes(16).toString('base64');
            
            // If it's an HTML file, inject the nonce into inline scripts and styles
            let responseContent = content;
            if (extname === '.html') {
                responseContent = content.toString('utf-8')
                    .replace(/<script(?![^>]*src=)([^>]*)>/gi, `<script nonce="${nonce}"$1>`)
                    .replace(/<style([^>]*)>/gi, `<style nonce="${nonce}"$1>`);
            }
            
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Access-Control-Allow-Origin': '*',
                'Content-Security-Policy': [
                    "default-src 'none'",
                    "script-src 'strict-dynamic' 'report-sample' 'nonce-" + nonce + "' 'unsafe-inline' https:",
                    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
                    "img-src 'self' data: blob: https://cdn.jsdelivr.net",
                    "font-src 'self' data: https://cdn.jsdelivr.net",
                    "connect-src 'self' https://cdn.jsdelivr.net " + CSP_REPORT_URL,
                    "object-src 'none'",
                    "base-uri 'none'",
                    "frame-ancestors 'self'",
                    "form-action 'self'",
                    "report-to csp-endpoint"
                ].join('; ') + ';',
                'Reporting-Endpoints': 'csp-endpoint="' + CSP_REPORT_URL + '"',
                'Report-To': JSON.stringify({
                    group: 'csp-endpoint',
                    max_age: 86400,
                    endpoints: [{ url: CSP_REPORT_URL }]
                })
            });
            res.end(responseContent, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n🎨 C4 Design Tokens Explorer running at:`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`\n   Environment: ${ENV}`);
    console.log(`   CSP Reports: ${CSP_REPORT_URL}`);
    console.log(`\n   Press Ctrl+C to stop\n`);
});
