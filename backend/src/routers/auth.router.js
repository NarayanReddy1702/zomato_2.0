import express from "express"
import { loginFoorPartner,  loginUser, logoutFoorPartner ,logoutUser, registerFoorPartner,  registerUser } from "../controllers/auth.controller.js"

const userRouter=express.Router()

//user authontication
userRouter.post("/user/register",registerUser)
userRouter.post("/user/login",loginUser)
userRouter.post("/user/logout",logoutUser)


//foor patner authontication 
userRouter.post("/foodPartner/food-partner-register",registerFoorPartner)
userRouter.post("/foodPartner/food-partner-login",loginFoorPartner)
userRouter.post("/foodPartner/food-partner-logout",logoutFoorPartner)
export  {userRouter}