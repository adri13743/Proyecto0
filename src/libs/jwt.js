import {tokenSecret} from "../config.js";
import jwt from "jsonwebtoken";
export function createToken(payload){
    return new Promise((resolve,reject)=>{
        console.log(tokenSecret);
        jwt.sign(
            payload,
            tokenSecret,
            {
                expiresIn:"1d"
            },
            (err,token)=>{
                if (err){
                    reject(err);
                }
                resolve(token);
            }
        );
    })
};