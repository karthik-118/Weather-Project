// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import connectDB from "./config/db.js";
// import favoritesRoutes from "./routes/favorites.js";
// import weatherRoutes from "./routes/weather.js"; // ✅ Import weather routes

// dotenv.config();
// connectDB();

// const app = express();

// app.use(
//   cors({
//     origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
//   })
// );
// app.use(express.json());

// // Health check route
// app.get("/", (req, res) =>
//   res.json({ ok: true, service: "WeatherTrack Pro API" })
// );

// // Routes
// app.use("/api/weather", weatherRoutes);
// app.use("/api/favorites", favoritesRoutes);

// // Basic error handler
// app.use((err, req, res, next) => {
//   console.error(err);
//   res
//     .status(err.status || 500)
//     .json({ message: err.message || "Server error" });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import favoritesRoutes from "./routes/favorites.js";
import weatherRoutes from "./routes/weather.js";
import authRoutes from "./routes/auth.js"; // ✅ New

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:3000" }));
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true, service: "WeatherTrack Pro API" }));

app.use("/api/weather", weatherRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/auth", authRoutes); // ✅ New

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
