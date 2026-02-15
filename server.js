
//This is to learn how to create the server and set the port 
//we can return the html as well as json

const http = require('http');

http.createServer((req,res)=>{
    res.write('<h1>Hello</h1>');
    
    res.write('<h1>I am Divyansh Jain</h1>');
    res.end();

}).listen(4000);