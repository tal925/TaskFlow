const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const projectsRoutes = require("./routes/projectsRoutes");
const logger = require("./middleware/logger");

const app = express();

// ================= MongoDB Connection =================

const mongoURI = "mongodb://127.0.0.1:27017/ProjectManager";

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// ================= Middlewares =================

app.use(cors());
app.use(express.json());
app.use(logger);

// ================= Routes =================

// test route
app.get("/", (req, res) => {
  res.send("🚀 Project Manager API is running");
});

// projects routes
app.use("/api/projects", projectsRoutes);

// ================= Server =================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
