import jwt from "jsonwebtoken";
import User from "../models/auth.model.js";

async function authUser(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(404).json({ message: "Failed to get token" });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ email: decode.email });
    req.user = user;
    next();
  } catch (error) {}
}


export default authUser
