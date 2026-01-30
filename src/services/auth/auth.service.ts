import { randomBytes } from "crypto";
import { generateToken, getRefreshToken } from "../../config/jwt";
import { AppDataSource } from "../../database/connection";
import { User } from "../../database/entities";
import { RefreshToken } from "../../database/entities/refrreshtoken";
import { sendAccountCreationEmail } from "../../utils/email";
import { comparePassword } from "../../utils/encryption";



interface AccessPayload{
    id:number,
    role:string
}

interface RefreshPayload{
    id:number
}


export class AuthService{
    

    private userRepo=AppDataSource.getRepository(User);
    private refreshRepo=AppDataSource.getRepository(RefreshToken);

     async login(email:string,password:string,res:any)
        {
                const user = await this.userRepo.findOne({ where: { email } });
                if (!user || !(await comparePassword(password, user.password)))
                     {
                        throw new Error("Invalid credentials");
                    }

                const accesspayload :AccessPayload ={id:user.id,role:user.role};
                const accessToken= generateToken(accesspayload);

                const refreshpayload :RefreshPayload ={id:user.id};
                const refreshToken=getRefreshToken(refreshpayload);

                const tokenRecord=this.refreshRepo.create({
                    token:refreshToken,
                    userId:user.id,
                    expiresAt:new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                    revoked:false
                } as any);

                await this.refreshRepo.save(tokenRecord);

                res.cookie("access_token",accessToken,{
                    httpOnly:true,
                    signed:true,
                    maxAge: 60 * 60 * 100,
                    samesite:"lax",
                    secure:false
                })

                res.cookie("refresh_token", refreshToken,{
                    httpOnly:true,
                    signed:true,
                    maxAge: 7 * 24 * 60 * 60 * 100,
                    samesite:"lax",
                    secure:false
                })
                    
            return {
                    user: {
                        id: user.id,
                        email: user.email,
                        name: user.name,
                        role: user.role,
                        needsPasswordChange: user.isActive,
                    },
            };
     }

async newlogin(email:string,role:string,name:string,res:any)
        {
                const exists = await this.userRepo.findOneBy({ email: email });
                if (exists) throw new Error("Email already in use");

                const tempPassword = randomBytes(8).toString("hex");

                const user = this.userRepo.create({
                email: email,
                password: tempPassword, // ✅ FIXED
                name: name,
                role: role ,
                isActive: false,
       });

          await this.userRepo.save(user);
          await sendAccountCreationEmail(email,name, tempPassword);

           return {
           id: user.id,
           email: user.email,
           name: user.name,
           role: user.role,
      };
  
     }
    }