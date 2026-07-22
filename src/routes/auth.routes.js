import express from "express";
import { registerUser } from "../controllers/auth.controllers.js"
import { loginUser, updateUser, temporaryRegisterUser, regenerateOtp } from "../controllers/auth.controllers.js"
import setUser from "../middlewares/setuser.middleware.js";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.patch("/update-user", setUser, upload.single("profileimage"), updateUser)
router.post("/temporary-register", upload.single("profileimage"), temporaryRegisterUser)
router.patch("/regenerate-otp", regenerateOtp)


export default router;