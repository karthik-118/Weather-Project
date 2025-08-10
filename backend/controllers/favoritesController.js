import Favorite from "../models/Favorite.js";
import axios from "axios";

const OPEN_WEATHER_KEY = process.env.OPENWEATHER_KEY;

// GET /api/favorites
export const getFavorites = async (req, res, next) => {
  try {
    const favs = await Favorite.find().sort({ createdAt: -1 });
    res.json(favs);
  } catch (err) { next(err) }
};

// POST /api/favorites
// body: { name, country?, temp?, cond? }
export const addFavorite = async (req, res, next) => {
  try {
    const { name, country = "", temp = 0, cond = "" } = req.body;
    if (!name) return res.status(400).json({ message: "name is required" });

    const exists = await Favorite.findOne({ name: new RegExp(`^${name}$`, "i") });
    if (exists) return res.status(400).json({ message: "Favorite already exists" });

    const fav = await Favorite.create({ name, country, temp, cond });
    res.status(201).json(fav);
  } catch (err) { next(err) }
};

// DELETE /api/favorites/:id
export const removeFavorite = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Favorite.findByIdAndDelete(id);
    res.json({ message: "Removed" });
  } catch (err) { next(err) }
};

// DELETE /api/favorites  (clear all)
export const clearFavorites = async (req, res, next) => {
  try {
    await Favorite.deleteMany({});
    res.json({ message: "All favorites cleared" });
  } catch (err) { next(err) }
};

// PUT /api/favorites/:id/refresh  -> fetch latest weather for the favorite by city name
export const refreshFavorite = async (req, res, next) => {
  try {
    const { id } = req.params;
    const fav = await Favorite.findById(id);
    if (!fav) return res.status(404).json({ message: "Favorite not found" });
    if (!OPEN_WEATHER_KEY) return res.status(500).json({ message: "Server missing OPENWEATHER_KEY" });

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(fav.name)}&appid=${OPEN_WEATHER_KEY}&units=metric`;
    const resp = await axios.get(url);
    const data = resp.data;

    fav.temp = Math.round(data.main.temp);
    fav.cond = data.weather[0].main;
    await fav.save();

    res.json(fav);
  } catch (err) {
    // if OpenWeather returns 404, propagate a friendly message
    if (err.response && err.response.status === 404) return res.status(404).json({ message: "City not found in OpenWeather" });
    next(err);
  }
};
