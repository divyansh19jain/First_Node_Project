const http = require("http");

const userData = [

    {
        name : 'prince',
        email:'prince19jain@gmail.com',
        age : '27',
        job : 'Java Developer'
    },
    {
        name : 'ghanshyam',
        email:'ghanshyam19jain@gmail.com',
        age : '19',
        job : 'React Developer'
    },
    {
        name : 'golu',
        email:'golu19jain@gmail.com',
        age : '22',
        job : 'MERN Developer'
    },
    {
        name : 'Mohnish',
        email:'mohnish19jain@gmail.com',
        age : '23',
        job : 'Tester'
    }

]


http.createServer((req,res)=>{
    res.setHeader("Content-Type","application/json");
    res.write(JSON.stringify(userData));
    res.end();
}).listen(4100);