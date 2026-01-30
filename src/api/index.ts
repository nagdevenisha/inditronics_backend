import { Router } from "express";
import authRouter from "./auth/authRouter";
import userRouter from "./user/user.router";
import teamRouter from "./teams/team.Router";

const router=Router();

router.use("/auth",authRouter);
router.use("/dashboard",userRouter);
router.use("/teams",teamRouter);

export default router;