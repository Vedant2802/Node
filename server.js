const http = require("node:http")

// console.log(http)

const server = http.createServer((req,res)=>{

    if(req.url === "/name"){
        res.end("My name is vedant")
    }
    res.end("Hello Akshat Vedant")
})

server.listen(7777)