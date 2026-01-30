import { Request, Response } from "express";
import userService from "../../services/user/user.service";
import { sendError, sendSuccess } from "../../utils/response";



export const city=async(req:Request,res:Response)=>{
          
    try{
           const data=await userService.city();
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   

     
}

export const station=async(req:Request,res:Response)=>{
          
    try{
           const data=await userService.station();
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   
}

export const addData=async(req:Request,res:Response)=>{
          
    const{city,station}=req.body;
    try{
           const data=await userService.addData(city,station,res);
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   
}

export const users=async(req:Request,res:Response)=>{
          
    try{
           const data=await userService.users();
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   
}

export const updateUser=async(req:Request,res:Response)=>{
          
    try{   
           const{email,role} =req.body;
           const data=await userService.updateUser(email,role,res);
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   
}

export const deleteUser=async(req:Request,res:Response)=>{
          
    try{   
           const{email} =req.body;
           const data=await userService.deleteUser(email,res);
           sendSuccess(res,data,"success");
    }
    catch(e:any)
    {
         sendError(res,e.message,401)
    }
   
}