import express from "express";
import { userRouter } from "./routers/auth.router.js";
import foodRouter from "./routers/food.router.js";
import cookieParser from "cookie-parser";
import profileRouter from "./routers/profile.router.js"
import cors from "cors";

import dotenv from "dotenv";
const app = express();

app.use(express.json());
dotenv.config();
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use("/api/auth", userRouter);
app.use("/api/food", foodRouter);
app.use("/api/profile", profileRouter);

export default app;
