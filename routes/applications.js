import express from "express";
import Application from "../models/Application.js";

const router = express.Router();

// Create new application
router.post("/", async (req, res) => {
  try {
    const app = new Application(req.body);
    await app.save();
    res.status(201).json({ message: "Application submitted successfully!" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get applications (optionally filter by gender)
router.get("/", async (req, res) => {
  try {
    const { gender } = req.query;
    const filter = gender ? { gender } : {};
    const apps = await Application.find(filter).sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
