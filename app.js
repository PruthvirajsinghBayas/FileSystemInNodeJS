const http = require('http');
const fs = require('fs');

// Create server
const app = http.createServer((req, res) => {
    res.end('Hello ...');
});

// Listen only once
app.listen(7000, () => {
    console.log('Server Running');
});

// Write to file
fs.writeFileSync('pruthvirajKiFIle.txt', 'This is first line of file...');

// Read and log file
const fileData = fs.readFileSync('pruthvirajKiFIle.txt', 'utf-8');
console.log("fileData -->>>>", fileData);

// Append to file
fs.appendFileSync('pruthvirajKiFIle.txt', "\n ********This is second line.....");

// Read and log appended file
const dataAfterAppend = fs.readFileSync('pruthvirajKiFIle.txt', 'utf-8');
console.log(dataAfterAppend);

// Delete file with error handling (try/catch)
try {
    fs.unlinkSync('pruthvirajKiFIle.txt');
    console.log('file deleted');
} catch (error) {
    console.log(error, "error");
}
