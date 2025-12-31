const express = require("express");
const Attendance = require("../models/Attendance");
const router = express.Router();

router.post("/add", async (req, res) => {
  const attendance = new Attendance(req.body);
  await attendance.save();
  res.json({ message: "Attendance Saved" });
});

router.get("/", async (req, res) => {
  const data = await Attendance.find();
  res.json(data);
});

module.exports = router;
