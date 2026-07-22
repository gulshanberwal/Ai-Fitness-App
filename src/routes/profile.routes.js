import express from "express";
import { profileForm, getProfile, updateProfile } from "../controllers/profile.controllers.js";
import setUser from "../middlewares/setuser.middleware.js";

const router = express.Router();

router.post("/profile-form", profileForm)

router.get("/profile", getProfile)

router.put("/update-profile", setUser, updateProfile)

export default router;