
const express = require("express");
const router = express.Router();
const {
  getAllAssignments,
  getAssignmentById,
  createAssignment,
  deleteAssignment,
} = require("../controllers/assignmentController");

// GET all
router.get("/", getAllAssignments);

// GET by ID
router.get("/:id", getAssignmentById);

// POST new
router.post("/", createAssignment);




// update functionality start 


router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const db = getDB(); 
    const assignments = db.collection("assignments");

    const existing = await assignments.findOne({ _id: new ObjectId(id) });

    if (!existing) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    if (existing.creatorEmail !== updatedData.creatorEmail) {
      return res.status(403).json({ message: "You are not the creator" });
    }

    const result = await assignments.updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedData }
    );

    res.json({ message: "Assignment updated successfully", result });
  } catch (error) {
    console.error("Error updating assignment:", error);
    res.status(500).json({ message: "Server error" });
  }
});




// delete functionality
const { ObjectId } = require("mongodb");
const { getDB } = require("../db/connect");

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const { email } = req.query;

  if (!email) {
    return res.status(401).json({ message: "Unauthorized: User not logged in." });
  }

  try {
    const db = getDB();

    const assignment = await db.collection("assignments").findOne({ _id: new ObjectId(id) });

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    if (assignment.creatorEmail !== email) {
      return res.status(403).json({ message: "Forbidden: You cannot delete this assignment." });
    }

    await db.collection("assignments").deleteOne({ _id: new ObjectId(id) });

    res.json({ message: "Assignment deleted successfully." });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Server error while deleting assignment." });
  }
});





module.exports = router;








