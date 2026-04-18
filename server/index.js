const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const soundRoutes = require("./routes/soundRoutes");

dotenv.config({ path: "../.env" });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded audio files as static
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/sounds", soundRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
