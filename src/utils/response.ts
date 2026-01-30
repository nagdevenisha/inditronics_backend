
import { Response } from "express";

export interface ApiResponse<T = any> {
  success: boolean;
  msg?: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  error?: any;
}

export const sendSuccess  = <d>(
    res:Response,
    data:d,
    msg="success",
    code=200,
    pagination?:ApiResponse["pagination"]
):Response=>{
        
    const payload:ApiResponse<d>={
        success:true,
        msg,
        data,
    }
     if (pagination) {
    payload.pagination = pagination;
  }

  return res.status(code).json(payload);
  
}

export const sendError  = (
    res:Response,
    msg="Internal server error",
    code=500,
    error?:any
):Response=>{
        
    const payload:ApiResponse={
        success:false,
        msg:msg,
        error:error || null
    }
    return res.status(code).json(payload);
}
      
