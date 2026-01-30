import { Router } from "express";
import { validationMiddleware } from "../../middleware/validationMiddleware";
import { addData, city, deleteUser, station, updateUser, users } from "./user.controller";
import { dataSchema, emailSchema, updateSchema } from "./user.validation";

const router=Router();

router.use("/city",city)
router.use("/station",station)
router.use("/addData",validationMiddleware({body:dataSchema}),addData)
router.use("/users",users)
router.use("/updateUser",validationMiddleware({body:updateSchema}),updateUser)
router.use("/deleteUser",validationMiddleware({body:emailSchema}),deleteUser)

export default router;