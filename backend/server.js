import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// connect database
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// start server
app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});