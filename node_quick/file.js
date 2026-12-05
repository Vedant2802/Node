const fs = require('fs');


// Synchronously write data to a file
fs.writeFileSync('hello.txt', 'Hello from Node.js!');

// Async write data to a file
fs.writeFile('hello_async.txt', 'Hello from Node.js asynchronously!', (err) => {
    if (err) throw err;
    console.log('The file has been saved!');
});
