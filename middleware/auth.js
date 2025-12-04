import User from '../models/User.js'
import jwt from 'jsonwebtoken'

export const protect = async(req,res,next)=>{
    let token;
    if(req.header.authorization&&req.headers.authorization.startsWith("Bearer")){
        try{token=req.headers.authorization.split("")[1]

        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        req.user=await user.findbyID(decoded.id).select("-password")
        return next();}
    catch(err){
        console.log("Token verification failed:",err.message);
        return res.status(401).json({message:"Not Authorized token failed"})
}
    }
    return res.status(401).json({message:"Sorry Authorization Failed"})
}