import express from "express";
import { deleteChat, getAllChats, getOneChat } from "../controllers/chat.controllers.js";
import setUser from "../middlewares/setuser.middleware.js";

const router = express.Router();

router.delete("/delete", setUser, deleteChat)

router.get("/chats", setUser, getAllChats )

router.get("/chats/:chatId", setUser, getOneChat)

export default router;