


const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.json({ token });
});

module.exports = router;
