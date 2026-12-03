const http = require('http');

const server = http.createServer((req, res) => {
    res.end('Hello from Docker Multi-Stage Build!');
});

server.listen(3000, () => {
    console.log('Application running on port 3000');
});
