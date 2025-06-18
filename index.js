
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./db/connect");

const assignmentRoutes = require("./routes/assignments");
// const submissionRoutes = require("./routes/submissions");
// const authRoutes = require("./routes/auth");

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// 👇 THESE must be valid routers!


// const assignmentRoutes = require("./routes/assignments");
// app.use("/api", assignmentRoutes);

app.use("/api/assignments", assignmentRoutes);
// app.use("/api/submissions", submissionRoutes);
// app.use("/api/auth", authRoutes);

const submissionRoutes = require("./routes/submissionRoutes");
app.use("/api/submissions", submissionRoutes);


// Start server
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`✅ Server is running on port ${port}`);
  });
});
