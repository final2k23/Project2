const express = require("express");
const Menu = require("../models/Menu");
const router = express.Router();

router.post("/add", async (req, res) => {
  const menu = new Menu(req.body);
  await menu.save();
  res.json({ message: "Menu Added" });
});

router.get("/", async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
});

module.exports = router;
