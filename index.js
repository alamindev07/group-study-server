
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./db/connect");

// Import Routes
const assignmentRoutes = require("./routes/assignments");
const submissionRoutes = require("./routes/submissionRoutes");
const jwtRoute = require("./routes/jwtt");

// Import Middleware
const verifyToken = require("./middleware/verifyToken");

const app = express();

// ✅ Connect to MongoDB
connectDB();

// ✅ Middleware Setup
app.use(cors());
app.use(express.json());

// ✅ Routes Setup
app.use("/api/assignments", assignmentRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/jwt", jwtRoute);

// ✅ Example of Protected Route (Optional)
app.get("/api/protected", verifyToken, (req, res) => {
  res.json({ message: "Access granted to protected route!", user: req.user });
});

// ✅ Default Route
app.get("/", (req, res) => {
  res.send("📚 Group Study Hub API is running.");
});

// ✅ i used listen to a port in server.js file
module.exports = app;
