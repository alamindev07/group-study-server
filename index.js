
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./db/connect");

const assignmentRoutes = require("./routes/assignments");


const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// 👇 THESE must be valid routers!




app.use("/api/assignments", assignmentRoutes);


const submissionRoutes = require("./routes/submissionRoutes");
app.use("/api/submissions", submissionRoutes);


// Start server
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`✅ Server is running on port ${port}`);
  });
});
