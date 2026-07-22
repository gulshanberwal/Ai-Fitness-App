import express from "express";
import { getPlan, updateTargets, updateWorkout, updateDiet } from "../controllers/workoutdiet.controllers.js";
import setUser from "../middlewares/setuser.middleware.js";

const router = express.Router();

router.get("/get-plan", setUser, getPlan)

router.patch("/update-targets", setUser, updateTargets)

router.patch("/update-workout", setUser, updateWorkout)

router.patch("/update-diet", setUser, updateDiet)

export default router;