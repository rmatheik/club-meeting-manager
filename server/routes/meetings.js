import express from "express";
import { ObjectId } from "mongodb";
import db from "../db/connection.js";
const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const { club_id, description, date } = req.body;

    // convert club_id string to ObjectId
    const meeting = {
      club_id: new ObjectId(club_id),
      description,
      date,
    };

    const result = await db.collection("meetings").insertOne(meeting);
    res.json(result);
  } catch (err) {
    console.error("Error creating meeting:", err);
    res.status(500).json({ error: "Failed to create meeting" });
  }
});


// READ (with optional filters)
router.get("/", async (req, res) => {
  const query = {};

  // Filter by club_id
  if (req.query.club_id) {
    try {
      query.club_id = new ObjectId(req.query.club_id);
    } catch (err) {
      console.error("Invalid club_id:", req.query.club_id);
      return res.status(400).json({ error: "Invalid club_id format" });
    }
  }

  // Filter by date range (if included)
  if (req.query.start && req.query.end) {
    query.date = { $gte: req.query.start, $lte: req.query.end };
  }

  try {
    const meetings = await db.collection("meetings").find(query).toArray();
    res.json(meetings);
  } catch (err) {
    console.error("Error fetching meetings:", err);
    res.status(500).json({ error: "Failed to load meetings" });
  }
});


// UPDATE
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  await db.collection("meetings").updateOne(
    { _id: new ObjectId(id) },
    { $set: req.body }
  );
  res.json({ message: "updated" });
});

// DELETE
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await db.collection("meetings").deleteOne({ _id: new ObjectId(id) });
  res.json({ message: "deleted" });
});

export default router;
/*
const session = client.startSession();
try {
  session.startTransaction();

  const newClub = { name: "New Club", description: "For transaction demo" };
  const newMeeting = { club_id: newClub._id, date: "2025-12-11", description: "Demo meeting" };

  await db.collection("clubs").insertOne(newClub, { session });
  await db.collection("meetings").insertOne(newMeeting, { session });

  await session.commitTransaction();
  console.log("Transaction committed.");
} catch (err) {
  await session.abortTransaction();
  console.error("Transaction aborted due to error:", err);
} finally {
  session.endSession();
}
*/
