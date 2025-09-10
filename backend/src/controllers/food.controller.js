import FoodItem from "../models/addItem.model.js";
import Like from "../models/like.mode.js";
import Save from "../models/save.model.js";
import storageService from "../service/storage.service.js";
import { v4 as uuid } from "uuid";

async function addItem(req, res) {
  try {
    const { name, video, description, foodPatner } = req.body;
    const { buffer } = req.file;
    const fileData = await storageService(buffer, uuid());
    const addItem = await FoodItem.create({
      name,
      video: fileData?.url,
      description,
      foodPartner: req.foodPartner?._id,
    });

    res.status(201).json({ message: "addItem Successfully !", addItem });
  } catch (error) {
    console.log(" Add item Error !");
    return res.status(401).json({ message: " Add item Error !" });
  }
}

async function getAllItem(req, res) {
  try {
    const allFoodItem = await FoodItem.find();
    if (!allFoodItem) {
      return res.status(404).json({ message: "Food Items are not found !" });
    }

    res
      .status(201)
      .json({ message: "Get all food items successfully !", allFoodItem });
  } catch (error) {
    res.status(404).json({ message: error });
  }
}

async function likeVideo(req, res) {
  const user = req.user;
  const { foodId } = req.body;

  const isAlreadyLikeUser = await Like.findOne({
    userId: user._id,
    foodId: foodId,
  });

  if (isAlreadyLikeUser) {
    await Like.deleteOne({
      userId: user._id,
      foodId,
    });

    await FoodItem.findByIdAndUpdate(foodId, {
      $inc: { likeCount: -1 },
    });

    return res.status(200).json({
      message: "Food unliked successfully",
    });
  }

  const like = await Like.create({
    userId: user._id,
    foodId,
  });
  await FoodItem.findByIdAndUpdate(foodId, {
    $inc: { likeCount: 1 },
  });

  res.status(201).json({ message: "Food liked successfully", like });
}

async function saveVideo(req, res) {
  const user = req.user;
  const { foodId } = req.body;
  const isUserIdAlreadySave = await Save.findOne({
    userId: user._id,
    foodId,
  });

  if (isUserIdAlreadySave) {
    await Save.deleteOne({ userId: user._id, foodId });
    await FoodItem.findByIdAndUpdate(foodId, {
      $inc: { saveCount: -1 },
    });

    return res.status(200).json({ message: "Food unsaved successfully" });
  }

  const save = await Save.create({
    userId: user._id,
    foodId,
  });

  await FoodItem.findByIdAndUpdate(foodId, {
    $inc: { saveCount: 1 },
  });
  res.status(201).json({ message: "Food Saved successfully !", save });
}

async function saveFood(req, res) {
  const user = req.user;
  console.log(user);
  
  const savedFoods = await Save.find({ userId:user._id }).populate("foodId");
  if (!savedFoods || savedFoods.length === 0) {
    return res.status(404).json({ message: "No saved foods found" });
  }

  res
    .status(201)
    .json({ message: "Saved foods retrieved successfully", savedFoods });
}

export { addItem, getAllItem, likeVideo, saveVideo, saveFood };
