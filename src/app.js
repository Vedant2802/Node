const express = require("express")

const server = express()

const { userAuth } = require("./middlewares/auth.js")

server.listen(2802, () => {
    console.log("Listening on 2802")
})

server.get("/user" , (req , res)=>{
    res.send("User get request")
    throw new Error("Error")
})
//  Request handlerL

// app.use("/hello" , (req, res) => {
//     res.send("hello , hello , hello")`
// })

// how to use query params

// server.get("/name", (req, res) => {
//     console.log(req.query)
//     console.log(req.params)
//     res.send({
//         "name": "Akshat Vedant"
//     })
//     // res.send(`${req.query}`)
// }) 

// server.use("/user", (req, res, next) => {
//     // the callback is the request handler
//     // res.send("Sending the response back")
//     // If no response is sent server gives a timeout after sometime
//     // So we have to send the response back
//     next()

// }, (req, res) => {
//     // there can be multiple route handlers inside the method that we use
//     // express gives us another parameter called next if we want to call the second request handler
//     res.send("Response 2")

// })

// server.use("/user", userAuth, () => {

// })

// server.get("/user", userAuth, (req, res) => {
//     // res.send("Request send successfully")
//     // console.log("request sent successfully")
// })

// Basic error handling at the end of the file

server.use("/", (err, req, res , next) => {
    if (err) {
        res.status(500).send("error found")
    }
})