// const { ObjectId } = require("mongodb");
// const { getDB } = require("../db/connect"); // ✅ Correct destructuring

// exports.getAllAssignments = async (req, res) => {
//   try {
//     const db = getDB();
//     const assignments = await db.collection("assignments").find().toArray();
//     res.send(assignments);
//   } catch (err) {
//     res.status(500).send({ message: "Failed to fetch assignments", error: err.message });
//   }
// };

// exports.getAssignmentById = async (req, res) => {
//   try {
//     const db = getDB();
//     const assignment = await db.collection("assignments").findOne({
//       _id: new ObjectId(req.params.id),
//     });
//     if (!assignment) return res.status(404).send({ message: "Assignment not found" });
//     res.send(assignment);
//   } catch (err) {
//     res.status(500).send({ message: "Error getting assignment", error: err.message });
//   }
// };

// exports.createAssignment = async (req, res) => {
//   try {
//     const db = getDB();
//     const newAssignment = req.body;

//     if (!newAssignment.title || !newAssignment.description || !newAssignment.dueDate) {
//       return res.status(400).send({ message: "Missing required fields" });
//     }

//     newAssignment.createdAt = new Date();
//     const result = await db.collection("assignments").insertOne(newAssignment);

//     res.status(201).send({ message: "Assignment created", insertedId: result.insertedId });
//   } catch (err) {
//     res.status(500).send({ message: "Failed to create assignment", error: err.message });
//   }
// };

// exports.deleteAssignment = async (req, res) => {
//   try {
//     const db = getDB();
//     const result = await db.collection("assignments").deleteOne({
//       _id: new ObjectId(req.params.id),
//     });
//     if (result.deletedCount === 0) {
//       return res.status(404).send({ message: "Assignment not found" });
//     }
//     res.send({ message: "Assignment deleted successfully" });
//   } catch (err) {
//     res.status(500).send({ message: "Failed to delete assignment", error: err.message });
//   }
// };






const { ObjectId } = require("mongodb");
const { getDB } = require("../db/connect"); // ✅ Correct destructuring

exports.getAllAssignments = async (req, res) => {
  try {
    const db = getDB();
    const assignments = await db.collection("assignments").find().toArray();
    res.send(assignments);
  } catch (err) {
    res.status(500).send({ message: "Failed to fetch assignments", error: err.message });
  }
};

exports.getAssignmentById = async (req, res) => {
  try {
    const db = getDB();
    const assignment = await db.collection("assignments").findOne({
      _id: new ObjectId(req.params.id),
    });
    if (!assignment) return res.status(404).send({ message: "Assignment not found" });
    res.send(assignment);
  } catch (err) {
    res.status(500).send({ message: "Error getting assignment", error: err.message });
  }
};

exports.createAssignment = async (req, res) => {
  try {
    const db = getDB();
    const {
      title,
      description,
      difficulty,
      marks,
      dueDate,
      thumbnail,
      creatorEmail,
    } = req.body;

    // Validate required fields
    if (!title || !description || !dueDate || !creatorEmail) {
      return res.status(400).send({ message: "Missing required fields (title, description, dueDate, creatorEmail)" });
    }

    const newAssignment = {
      title,
      description,
      difficulty,
      marks,
      dueDate,
      thumbnail,
      creatorEmail,
      createdAt: new Date(),
    };

    const result = await db.collection("assignments").insertOne(newAssignment);

    res.status(201).send({ message: "Assignment created", insertedId: result.insertedId });
  } catch (err) {
    res.status(500).send({ message: "Failed to create assignment", error: err.message });
  }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("assignments").deleteOne({
      _id: new ObjectId(req.params.id),
    });
    if (result.deletedCount === 0) {
      return res.status(404).send({ message: "Assignment not found" });
    }
    res.send({ message: "Assignment deleted successfully" });
  } catch (err) {
    res.status(500).send({ message: "Failed to delete assignment", error: err.message });
  }
};





