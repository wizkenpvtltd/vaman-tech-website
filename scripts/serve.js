/* Minimal static file server for local preview. Usage: node scripts/serve.js [port] */
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2]) || 3400;
const rootDir = path.resolve(__dirname, '..');

const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mp4': 'video/mp4',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.json': 'application/json'
};

http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    let filePath = path.join(rootDir, urlPath === '/' ? 'index.html' : urlPath);

    // Keep requests inside the project directory.
    if (!filePath.startsWith(rootDir)) {
        res.writeHead(403).end('Forbidden');
        return;
    }

    fs.stat(filePath, (err, stat) => {
        if (err || stat.isDirectory()) {
            res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
            return;
        }

        const type = TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
        const range = req.headers.range;

        // Range support so the hero video seeks and streams properly.
        if (range && type.startsWith('video')) {
            const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
            const start = parseInt(startStr, 10);
            const end = endStr ? parseInt(endStr, 10) : stat.size - 1;
            res.writeHead(206, {
                'Content-Range': `bytes ${start}-${end}/${stat.size}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': end - start + 1,
                'Content-Type': type
            });
            fs.createReadStream(filePath, { start, end }).pipe(res);
            return;
        }

        res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size });
        fs.createReadStream(filePath).pipe(res);
    });
}).listen(port, () => {
    console.log(`Serving ${rootDir} at http://localhost:${port}`);
});
