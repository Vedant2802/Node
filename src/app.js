const express = require("express")

const server = express()

server.listen(2802, () => {
    console.log("Listening on 2802")
})


//  Request handler

// app.use("/hello" , (req, res) => {
//     res.send("hello , hello , hello")`
// })

// how to use query params

server.get("/name", (req, res) => {
    console.log(req.query)
    console.log(req.params)
    res.send({
        "name": "Akshat Vedant"
    })
    // res.send(`${req.query}`)
}) 
