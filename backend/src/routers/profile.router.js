import express from "express"
import getFoodPartnerProfile from "../controllers/profile.controller.js"

const router = express.Router()

router.get("/:id",getFoodPartnerProfile)

export default router