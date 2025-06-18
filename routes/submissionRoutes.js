const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
const { getDB } = require("../db/connect");

router.post("/", async (req, res) => {
  const db = getDB();
  const submission = req.body;

  if (!submission.userEmail || !submission.assignmentId || !submission.googleDocLink) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const result = await db.collection("submissions").insertOne(submission);
    res.status(201).json({ message: "Submission created", result });
  } catch (err) {
    console.error("Submission error:", err);
    res.status(500).json({ message: "Server error during submission" });
  }
});

module.exports = router;
