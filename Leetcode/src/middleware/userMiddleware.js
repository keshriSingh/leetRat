const redisClient = require('../.config/redis');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

const userMiddleware = async (req,res,next)=>{
    try {
        const {token} = req.cookies;
    if(!token){
        throw new Error('Invalid token');
    }
    const payload = jwt.verify(token,process.env.SECRET_KEY);
    if(!payload){
        throw new Error('Invalid Token');
    }
    const {_id} = payload;
    if(!_id){
        throw new Error("Invalid ID");
    }
    const user = await User.findById(_id).populate({
        path:'problemSolved',
        select:'difficulty'
    });
    if(!user){
        throw new Error("User Does Not Exist");
    }
    const isBlocked = await redisClient.exists(`token:${token}`);
    if(isBlocked){
        throw new Error("Token Invalid");
    }
    req.result = user;

    next();

    } catch (error) {
        res.status(401).send("Error: "+error);
    }
            
}

module.exports = userMiddleware;