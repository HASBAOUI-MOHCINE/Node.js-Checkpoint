const fs = require('fs');

// 1. Create welcome.txt
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('welcome.txt has been created');
});

// 2. Read and console.log data from hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Content of hello.txt:', data);
});
