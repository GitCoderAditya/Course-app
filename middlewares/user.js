const jwt = require("jsonwebtoken");
const secretKey = "password";


function userMiddleware(req,res,next){
    const token = req.headers.token;
    const decoded = jwt.verify(token, secretKey);

    if(decoded){
        req.usedId = decoded.id;
        next();
    }else{
        res.status(403).json({
            message: " you are not signed in"
        })
    }
}

module.exports = {userMiddleware};