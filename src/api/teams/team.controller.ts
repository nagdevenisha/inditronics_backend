import { TeamServices } from "../../services/teams/teams.service";
import { sendError, sendSuccess } from "../../utils/response"
import {Request,Response} from "express" ;

const service=new TeamServices();

export const getCities=async(req:Request,res:Response)=>{
  
    try{
            const data=await service.cities();
            sendSuccess(res,data,"get all cities")
    }
    catch(e:any)
    {
          sendError(res,e.msg,401)
    }

}


export const getMembers=async(req:Request,res:Response)=>{
  
    try{
            const data=await service.members();
            sendSuccess(res,data,"get members")
    }
    catch(e:any)
    {
          sendError(res,e.msg,401)
    }

}

export const getStation=async(req:Request,res:Response)=>{
  
    try{
            const data=await service.station();
            sendSuccess(res,data,"get stations")
    }
    catch(e:any)
    {
          sendError(res,e.msg,401)
    }

}

export const getTeam=async(req:Request,res:Response)=>{
  
    try{
            const data=await service.teams();
            sendSuccess(res,data,"get stations")
    }
    catch(e:any)
    {
          sendError(res,e.msg,401)
    }

}


export const createTeam=async(req:Request,res:Response)=>{
      
    try{
            const{name,city,station,leadName,members}=req.body;
            const data=await service.newTeam( name, city, station, leadName, members );
            sendSuccess(res,data,"get stations")
    }
    catch(e:any)
    {
          sendError(res,e.msg,401)
    }

}
