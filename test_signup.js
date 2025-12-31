const http = require('http');

const data = JSON.stringify({
    name: "Test User " + Date.now(),
    mobile: "9" + Date.now().toString().slice(-9), // Random mobile
    password: "password123"
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/signup',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log("Testing POST http://localhost:5000/signup...");

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);

    let body = '';
    res.on('data', (chunk) => {
        body += chunk;
    });

    res.on('end', () => {
        console.log('Response Body:', body);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(data);
req.end();
