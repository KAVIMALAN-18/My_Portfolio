const http = require('http');
const data = JSON.stringify({
  fullName: 'Test User',
  emailAddress: 'test@example.com',
  message: 'Hello from automated test',
});
const options = {
  hostname: '127.0.0.1',
  port: 4000,
  path: '/api/contact-requests',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};
const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log(res.statusCode);
    console.log(body);
  });
});
req.on('error', (e) => {
  console.error('request error', e.message);
});
req.write(data);
req.end();
