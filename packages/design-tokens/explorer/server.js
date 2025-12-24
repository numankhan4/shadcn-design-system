const http = require('http');
const fs = require('fs');
const path = require('path');

const logger = require('../scripts/logger');

const PORT = 3002;

const serverLogger = logger.createOperationLogger('explorer-server');

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
};

const server = http.createServer((req, res) => {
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
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
                serverLogger.warn({
                    action: 'request_not_found',
                    path: req.url,
                    method: req.method,
                    status: 404
                });
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
                serverLogger.error({
                    action: 'request_error',
                    path: req.url,
                    method: req.method,
                    error: error.code,
                    status: 500
                });
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Access-Control-Allow-Origin': '*'
            });
            res.end(content, 'utf-8');
            serverLogger.debug({
                action: 'request_served',
                path: req.url,
                method: req.method,
                contentType: contentType,
                size: content.length,
                status: 200
            });
        }
    });
});

server.listen(PORT, () => {
    serverLogger.info({
        action: 'server_started',
        port: PORT,
        url: `http://localhost:${PORT}`,
        status: 'ready'
    });
});
