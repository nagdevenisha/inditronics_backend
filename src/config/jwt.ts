import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { env } from './env';
import { error } from 'node:console';


interface AccessPayload{
     id:number,
     role:string
}

interface RefreshPayload{
    id:number
}

const getSecret=(secret:string | undefined,fallback:string):Secret=>{

    const s=secret ?? fallback;
    if(!s) throw error("jwt secret is missing");
    return s as Secret;
      
}

const getExpiresIn=(val:string | undefined,fallback:string):SignOptions["expiresIn"]=>{
        
    return(val ?? fallback) as SignOptions["expiresIn"];
}

export const generateToken=(payload:AccessPayload):string=>{

    const secret = getSecret(env.jwt.secret, "fallback-jwt-secret-change-me");
    const options: SignOptions = {
        expiresIn: getExpiresIn(env.jwt.expiresIn, "1h"),
    };
      return jwt.sign(payload,secret,options);
}

export const getRefreshToken=(payload:RefreshPayload):string=>{

    const secret = getSecret(env.jwt.refreshSecret, "fallback-jwt-refresh-secret-change-me");
    const options: SignOptions = {
        expiresIn: getExpiresIn(env.jwt.expiresIn, "7d"),
    };
      return jwt.sign(payload,secret,options);
}