import express from "express";
import { generateResponse, chatwithgemini } from "../controllers/gemini.controllers.js";
import setUser from "../middlewares/setuser.middleware.js";
import geminiLimiter from "../middlewares/limiter.middleware.js";

const router = express.Router();

router.post("/plan", geminiLimiter, setUser, generateResponse);

router.post("/chat", geminiLimiter, setUser, chatwithgemini)

export default router;