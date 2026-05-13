const http = require('http');
http.get('http://localhost:3000', (res) => {
  console.log('STATUS:', res.statusCode);
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    console.log('First 300 chars:');
    console.log(data.slice(0, 300));
  });
}).on('error', (e) => console.error('ERROR:', e.message));
