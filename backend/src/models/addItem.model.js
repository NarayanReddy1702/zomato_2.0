import {mongoose} from "mongoose"

const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"FoodPartner"
    },
    likeCount:{
        type:Number,
        default:0
    },
    saveCount:{
        type:Number,
        default:0
    }
},{timestamps:true})


const FoodItem=mongoose.model("foodItem",foodSchema)

export default FoodItem