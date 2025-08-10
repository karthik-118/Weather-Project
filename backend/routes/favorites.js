import express from "express";
import {
  getFavorites,
  addFavorite,
  removeFavorite,
  clearFavorites,
  refreshFavorite
} from "../controllers/favoritesController.js";

const router = express.Router();

router.get("/", getFavorites);
router.post("/", addFavorite);
router.delete("/:id", removeFavorite);
router.delete("/", clearFavorites);
router.put("/:id/refresh", refreshFavorite);

export default router;
