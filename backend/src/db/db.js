import mongoose from "mongoose";

 function connectDB(){
    try {
      mongoose.connect('mongodb://127.0.0.1:27017/zomato')
      console.log('Connected!')
    } catch (error) {
        console.log("DB Connection Failed",error)
    }
}

export default connectDB