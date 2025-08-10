import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, default: "" },
  temp: { type: Number, default: 0 },
  cond: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

const Favorite = mongoose.model("Favorite", favoriteSchema);
export default Favorite;
