import { validationMiddleware } from "../../middleware/validationMiddleware";
import { login, newLogin } from "./authController";
import { loginSchema, userSchema } from "./auth.validations";
import { Router } from "express";


const router=Router();
router.post("/signup",validationMiddleware({body:loginSchema}) ,login);
router.post("/newuser",validationMiddleware({body:userSchema}) ,newLogin);

export default router;