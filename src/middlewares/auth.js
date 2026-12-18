

const middle = (req, res, next) => {
    const token = "zyz"
    if (token === "zyz") {
        res.send("user authorized")
    }
    else {
        res.status(401).send("Unauthorized")
    }
    next()
}

module.exports = {
    userAuth: middle
}