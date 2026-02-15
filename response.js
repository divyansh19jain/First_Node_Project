const http = require('http');
const num = "19 Feb";
http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.write(`
<html>
<body>
<h1>My First Heading</h1>
<p>This is the value of num `+ num + `</p>
<p>This is the Current Date  `+ new Date() + `</p>
</body>
</html>
        `);
    res.end();
}).listen(4000);