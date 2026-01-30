import {Request,Response} from "express" ;
import { AuthService } from "../../services/auth/auth.service";
import { sendError, sendSuccess } from "../../utils/response";


const service=new AuthService()

export const login = async (req: Request, res: Response) => {

  try {
    const { email, password } = req.body;
    console.log(email,password)
    const data = await service.login(email, password, res);
    console.log(data)
    sendSuccess(res, data, "Logged in");
    console.log("Logged in")
  } catch (e: any) {
    sendError(res, e.message, 401);
    console.log("err login")
  }
};

export const newLogin = async (req: Request, res: Response) => {

  try {
    const { email, role,name } = req.body;
    const data = await service.newlogin(email, role,name, res);
    console.log(data)
    sendSuccess(res, data, "new Logged in");
    console.log("Logged in")
  } catch (e: any) {
    sendError(res, e.message, 401);
    console.log("err login")
  }
};
