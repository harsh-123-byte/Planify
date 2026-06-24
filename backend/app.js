const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const profileRoutes = require("./routes/profileRoutes");

const allowedOrigins = [
  "https://planify-frontend-k5r7.onrender.com",
  "https://planify-backend-yysz.onrender.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5000",
  "http://127.0.0.1:5000",
];

app.use(express.json());
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS policy: origin not allowed"));
    }
  },
  credentials: true,
}));
app.options("*", cors());

const mongoUrl = process.env.MONGODB_URL;
if (!mongoUrl) {
  console.error("MONGODB_URL is not defined. Set it in backend/.env.");
  process.exit(1);
}

mongoose.set("strictQuery", false);
mongoose.connect(mongoUrl)
  .then(() => {
    console.log("MongoDB connected...");

    app.use("/api/auth", authRoutes);
    app.use("/api/tasks", taskRoutes);
    app.use("/api/profile", profileRoutes);

    if (process.env.NODE_ENV === "production") {
      app.use(express.static(path.resolve(__dirname, "../frontend/build")));
      app.get("*", (req, res) => res.sendFile(path.resolve(__dirname, "../frontend/build/index.html")));
    }

    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Backend is running on port ${port}`);
    });
  })
  .catch(err => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
