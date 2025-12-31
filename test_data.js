const http = require('http');

const paths = ['/products', '/tech', '/schemes'];

paths.forEach(path => {
    const options = {
        hostname: 'localhost',
        port: 5000,
        path: path,
        method: 'GET'
    };

    const req = http.request(options, (res) => {
        let body = '';
        res.on('data', (chunk) => body += chunk);
        res.on('end', () => {
            console.log(`GET ${path}: STATUS ${res.statusCode}, Items: ${JSON.parse(body).length}`);
        });
    });

    req.on('error', (e) => {
        console.error(`GET ${path} FAILED: ${e.message}`);
    });

    req.end();
});
