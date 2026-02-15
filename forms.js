const http = require('http');
const fs = require("fs");

http.createServer((req, res) => {
    
    fs.readFile('html/form.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(500, { "content-type": 'text/plain' })
            res.end('error ');
            return
        }
        res.writeHead(200,{"content-type":'text/html'})
        if(req.url === '/'){
            res.write(data);
        }else if(req.url === '/submit'){
            res.write("<h1>Data Submited</h1>");
        }
        res.end();
    });

}).listen(3333);










// http.createServer((req,res)=>{
//     res.writeHead(200,{"content-type":'text/html'})
//     console.log(req.url);

//     if(req.url === '/'){
//     res.write(`
//             <form action="/submit" method="post">
//                 <input type="text" placeholder="enter name :- " name='name' />
//                 <input type="text" placeholder="enter password :- " name='password' />
//                 <button>Submit</button>
//             </form>
//         `);
//         }else if(req.url === '/submit'){
//             res.write("<h1>Data Submited</h1>");
//         }
//     res.end();
// }).listen(1111);