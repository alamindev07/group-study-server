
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

// DELETE by ID
router.delete("/:id", deleteAssignment);

module.exports = router;








