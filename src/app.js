const express = require("express")

const app = express()

app.listen(2802, () => {
    console.log("Listening on 2802")
})


//  Request handler

app.use("/" , (req, res) => {
    res.send("hello")
})