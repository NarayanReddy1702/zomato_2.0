import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    contactName:{
      type:String,
      required:true
    },
    phone:{
      type:String,
      required:true
    },
    address:{
      type:String,
      required:true
    },
  },
  { timestamps: true }
);

const FoodPartner = mongoose.model("FoodPatner", foodPartnerSchema);

export default FoodPartner;
