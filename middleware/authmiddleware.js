const jwt = require("jsonwebtoken");

const protect = (req,res,next)=>{

    const authHeader =
    req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message:"No token provided"
        });
    }

    const token =
    authHeader.split(" ")[1];

    try{

        const decoded =
        jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    }catch(error){

        return res.status(401).json({
            message:"Token expired or invalid"
        });
    }
};

const authorize = (...roles)=>{
     return (req,res,next)=>{

        if( !roles.includes(req.user.role)
        ){ return res.status(403).json({
                message:"Forbidden"
            });
        } next();
    };
};

const ActivityLog =
require("../models/ActivityLog");

const logActivity = async ( action, user, ip )=>{
    await ActivityLog.create({
        action,
        user,
        ipAddress:ip
    });
};


module.exports = { protect, authorize, logActivity };