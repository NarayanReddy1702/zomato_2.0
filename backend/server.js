import app from "./src/app.js";
import connectDB from "./src/db/db.js";
const port = 5000

connectDB()

app.listen(port,()=>{
    console.log(`The app is runing on port ${port}`);
})
