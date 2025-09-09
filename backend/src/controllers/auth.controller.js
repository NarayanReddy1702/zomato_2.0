import User from "../models/auth.model.js";

import jwt from "jsonwebtoken";
import FoodPartner from "../models/foodPartner.model.js";
import bcrypt from "bcryptjs";

async function registerUser(req, res) {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(201).json({ message: "You already have an account !" });
    }

    const hashPassowrd = await bcrypt.hash(password, 10);
    console.log(hashPassowrd);

    const createUser = await User.create({
      fullName,
      email,
      password: hashPassowrd,
    });

    const token = jwt.sign({id:createUser._id,email:createUser.email}, process.env.JWT_SECRET);
    if (!token) {
      return res.status(400).json({ message: "Failed to genearate Token" });
    }

    res.cookie("token", token,{
       httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour in ms
    });
    res
      .status(201)
      .json({ message: "User Registered Successfully", createUser,token });
  } catch (error) {
    res.status(500).json({ message: "Register user Error", error });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existUser = await User.findOne({ email });
    if (!existUser) {
      return res.status(200).json({ message: "Don't have any account" });
    }
    const isPasswordValid=await bcrypt.compare(password,existUser.password)
    if(!isPasswordValid){
 return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({id:existUser._id,email:existUser.email}, process.env.JWT_SECRET);

    res.cookie("token", token,{
       httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour in ms
    });
    res.status(201).json({ message: "User login Successfully", existUser,token });
  } catch (error) {
    res.status(404).json({ message: "loginUser Error" });
  }
}

async function logoutUser(req, res) {
  res.clearCookie("token",{
    httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
  });
  res.status(200).json({ message: "Logout Successfully!" });
}

async function registerFoorPartner(req,res) {
  try {
    const { name, email, password, contactName, phone, address } = req.body;
     if (!name || !email || !password || !contactName || !phone || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existFoodPaterner = await FoodPartner.findOne({ email });
    if (existFoodPaterner) {
      return res
        .status(400)
        .json({ message: "FoodPartner already has an account" });
    }

    const hashPassowrd = await bcrypt.hash(password, 10);
    const createFoodPartner = await FoodPartner.create({
      name,
      email,
      password: hashPassowrd,
      contactName,
      phone,
      address,
    });

       const foodPartnerToken = jwt.sign( { id: createFoodPartner._id, email: createFoodPartner.email }, process.env.JWT_SECRET);
       if (!foodPartnerToken) {
      return res.status(400).json({ message: "Failed to genearate Token" });
       }
        res.cookie("foodPartnerToken", foodPartnerToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour in ms
    });

     res
      .status(201)
      .json({ message: "Food Partner Register Successfully!" , createFoodPartner,foodPartnerToken});
  } catch (error) {
    res.status(401).json({ message: "FoodPartner Register Failed !" });
  }
}

async function loginFoorPartner(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
     
    const existFoodPartner = await FoodPartner.findOne({ email });
    if (!existFoodPartner) {
      return res.status(404).json({ message: "Something Went Wrong !" });
    }
    const isPasswordValid =await  bcrypt.compare(password,existFoodPartner.password)
    if(!isPasswordValid){
         return res.status(401).json({ message: "Invalid email or password" });
    }
    const foodPartnerToken = jwt.sign({id:existFoodPartner._id, email: existFoodPartner.email}, process.env.JWT_SECRET);
    if (!foodPartnerToken) {
      return res
        .status(404)
        .json({ message: "Failed to genearate partnerToken" });
    }

    res.cookie("foodPartnerToken", foodPartnerToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour in ms
    });

    res
      .status(201)
      .json({ message: "FoodPartner login Successfully", existFoodPartner,foodPartnerToken });
  } catch (error) {
    res.status(404).json({ message: "loginFoodPartner Error" });
  }
}

async function logoutFoorPartner(req, res) {
  res.clearCookie("foodPartnerToken",{
    httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only in prod (HTTPS)
      sameSite: "strict",
  });
  res.status(200).json({ message: "Logout Successfully!" });
}

export {
  registerUser,
  loginUser,
  logoutUser,
  registerFoorPartner,
  loginFoorPartner,
  logoutFoorPartner,
};
