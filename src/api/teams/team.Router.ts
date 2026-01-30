import { Router } from "express";
import { createTeam, getCities, getMembers, getStation, getTeam } from "./team.controller";
import { validationMiddleware } from "../../middleware/validationMiddleware";
import { teamSchema } from "./team.validation";

const router=Router();
router.post("/cities",getCities)
router.post("/members",getMembers)
router.post("/station",getStation)
router.post("/getTeam",getTeam)
router.post("/newTeam",validationMiddleware({body:teamSchema}),createTeam)

export default router;