import express from "express"
import { addItem, getAllItem, likeVideo, saveFood, saveVideo } from "../controllers/food.controller.js"
import authFoodPatner from "../middlewares/foodPartner.middleware.js"
import multer from "multer"
import authUser from "../middlewares/auth.middleware.js"

const router = express.Router()
const upload = multer({
    storage:multer.memoryStorage(),
})

router.post("/",authFoodPatner,upload.single("video"),addItem)
router.get("/getAllFoodItems",authUser,getAllItem)
router.post("/like",authUser,likeVideo)
router.post("/save",authUser,saveVideo)
router.get("/save",authUser,saveFood)

export default router