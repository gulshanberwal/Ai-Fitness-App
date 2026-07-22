import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import geminiRoutes from "./routes/gemini.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import workoutdietRoutes from "./routes/workoutdiet.routes.js"


const app = express();

// app.use(cors({
//     origin: process.env.FRONTEND_URL,
//     credentials: true
// }))

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

app.use(express.json());
app.use(cookieParser())

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes)
app.use("/api/gemini", geminiRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/workout-diet", workoutdietRoutes)

export default app;