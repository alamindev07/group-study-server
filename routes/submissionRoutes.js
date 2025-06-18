
const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
const { getDB } = require("../db/connect");


// POST: Create a submission
router.post("/", async (req, res) => {
  const db = getDB();
  const submission = {
    ...req.body,
    submittedAt: new Date(), 
    status: "pending"        
  };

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



// GET all submissions with assignment data
router.get("/all", async (req, res) => {
  try {
    const db = getDB();

    const submissions = await db.collection("submissions").find().toArray();

    const assignmentIds = submissions.map(s => s.assignmentId).filter(Boolean);

    const assignments = await db
      .collection("assignments")
      .find({ _id: { $in: assignmentIds.map(id => new ObjectId(id)) } })
      .toArray();

    const assignmentMap = {};
    assignments.forEach(a => {
      assignmentMap[a._id.toString()] = a;
    });

    const enrichedSubmissions = submissions.map(sub => {
      const assignment = assignmentMap[sub.assignmentId];
      return {
        ...sub,
        title: assignment?.title || "N/A",
        marks: assignment?.marks || "N/A",
      };
    });

    res.json(enrichedSubmissions);
  } catch (error) {
    console.error("Failed to fetch all submissions:", error);
    res.status(500).json({ message: "Server error" });
  }
});




// GET: Submissions by logged-in user (with assignment info)
router.get("/", async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: "Missing user email" });
  }

  try {
    const db = getDB();

   
    const submissions = await db
      .collection("submissions")
      .find({ userEmail: email })
      .toArray();

    
    const assignmentIds = submissions.map((s) => new ObjectId(s.assignmentId));

    const assignments = await db
      .collection("assignments")
      .find({ _id: { $in: assignmentIds } })
      .toArray();

    const enrichedSubmissions = submissions.map((submission) => {
      const assignment = assignments.find(
        (a) => a._id.toString() === submission.assignmentId
      );

      return {
        ...submission,
        title: assignment?.title || "Untitled",
        totalMarks: assignment?.totalMarks || "N/A",
      };
    });

    res.json(enrichedSubmissions);
  } catch (error) {
    console.error("Failed to fetch user submissions:", error);
    res.status(500).json({ message: "Server error" });
  }
});



//  GET: All submissions (for admin)
router.get("/all", async (req, res) => {
  try {
    const db = getDB();
    const submissions = await db.collection("submissions").find().toArray();
    res.json(submissions);
  } catch (error) {
    console.error("Failed to fetch all submissions:", error);
    res.status(500).json({ message: "Server error" });
  }
});


//  PUT: Grade a submission
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { obtainedMarks, feedback, examinerEmail } = req.body;

  try {
    const db = getDB();
    const submission = await db.collection("submissions").findOne({ _id: new ObjectId(id) });

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    if (submission.userEmail === examinerEmail) {
      return res.status(403).json({ message: "You cannot grade your own submission" });
    }

    const updateResult = await db.collection("submissions").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          obtainedMarks: parseInt(obtainedMarks),
          feedback,
          status: "graded",
        },
      }
    );

    res.json({ message: "Submission graded successfully", updateResult });
  } catch (error) {
    console.error("Grade update error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;





