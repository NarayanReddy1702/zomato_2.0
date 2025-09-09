import mongoose from "mongoose"


const likeSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    foodId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodItem",
        required:true

    }
},{timestamps:true})

const Like = mongoose.model("like",likeSchema)

export default Like