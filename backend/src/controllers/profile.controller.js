import FoodPartner from "../models/foodPartner.model.js";
import FoodItem from "../models/addItem.model.js";

async function getFoodPartnerProfile(req,res){
    try{    
    const {id}= req.params
         console.log(id);
         const getProfile = await FoodPartner.findOne({_id:id})
         const getAllFoodItemByPartner=await FoodItem.find({foodPartner:id})
         if (!getProfile) {
      return res.status(404).json({ message: "Food Partner not found" });
    }
    if(!getAllFoodItemByPartner){
        return res.status(404).json({message:"Till The Food partner doesn't add any foodItem"})
    }

    res.status(200).json({message:"Get Profile Successfully",FoodItem:{
        ...getProfile.toObject(),
        foodItems:getAllFoodItemByPartner
    }});
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
}

export default getFoodPartnerProfile