import jwt from "jsonwebtoken";
import {tokenSecret} from "../config.js";
export const authToken  =(req, res, next)=>{
    const {token} = req.cookies; // gracias a la libreria cookieParser
    if(!token){
        return res.status(401).json({message: "No token, authorization denied"});
    }
    jwt.verify(token,tokenSecret, (err, user)=>{
        if(err){return res.status(403).json({message: "Invalid token, authorization denied"});}
        req.user=user;//se guarda los datos de la cookie
    });//validar que el token lo crea el servidor y no es malicioso
    next();
}
