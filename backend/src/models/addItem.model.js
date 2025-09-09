import {mongoose,Schema,model} from "mongoose"

const foodSchema = new Schema({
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


const FoodItem=model("foodItem",foodSchema)

export default FoodItem