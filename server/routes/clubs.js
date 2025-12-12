import express from "express";
import db from "../db/connection.js"; // make sure this path matches your project
const router = express.Router();

//  GET /api/clubs — return all clubs
router.get("/", async (_req, res) => {
  try {
    const clubs = await db.collection("clubs").find({}).toArray();
    res.json(clubs);
  } catch (err) {
    console.error("Error fetching clubs:", err);
    res.status(500).json({ error: "Failed to load clubs" });
  }
});

//  POST /api/clubs — add a new club (optional but nice to have)
router.post("/", async (req, res) => {
  try {
    const club = req.body;
    const result = await db.collection("clubs").insertOne(club);
    res.json(result);
  } catch (err) {
    console.error("Error adding club:", err);
    res.status(500).json({ error: "Failed to add club" });
  }
});

export default router;
