
import jwt from "jsonwebtoken"
import FoodPatner from "../models/foodPartner.model.js"
async function authFoodPatner(req,res,next){
try {
        const token =req.cookies.foodPartnerToken
        if(!token){
            return res.status(404).json({message:"Failed to get token"})
        }
    
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        const getUser = await FoodPatner.findOne({email:decode.email})
        req.foodPartner=getUser
        next() 
} catch (error) {
    res.status(401).json({message:"Invalid Token"})
}
}  
export default authFoodPatner