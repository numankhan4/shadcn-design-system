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



// Use environment variable or default to local
const ENV = process.env.NODE_ENV || 'local';

// Ensure CSP reports directory exists
if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {

    let filePath = '.' + req.url;
    
    if (filePath === './') {
        filePath = './explorer/colors-explorer.html';
    }
    
    // Handle image requests - look in explorer directory
    if (filePath.match(/\.(webp|png|jpg|jpeg|gif|svg)$/i)) {
        filePath = './explorer' + req.url;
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
                    "connect-src 'self' https://cdn.jsdelivr.net ",
                    "object-src 'none'",
                    "base-uri 'none'",
                    "frame-ancestors 'self'",
                    "form-action 'self'",
                    "report-to csp-endpoint"
                ].join('; ') + ';'
            });
            res.end(responseContent, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`\n🎨 C4 Design Tokens Explorer running at:`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`\n   Environment: ${ENV}`);
    console.log(`\n   Press Ctrl+C to stop\n`);
});
