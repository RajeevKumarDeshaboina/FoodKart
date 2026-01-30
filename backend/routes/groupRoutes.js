const express = require("express");
const router = express.Router();
const Group = require("../models/Group");

// Create Group
router.post("/create", async (req, res) => {
  try {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    const group = new Group({
      groupCode: code,
      members: [req.body.userId],
      cart: []
    });

    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Join Group
router.post("/join", async (req, res) => {
  try {
    const { groupCode, userId } = req.body;

    const group = await Group.findOne({ groupCode });
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    if (!group.members.includes(userId)) {
      group.members.push(userId);
    }

    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add item to group cart
router.post("/add-item", async (req, res) => {
  try {
    const { groupCode, item } = req.body;

    const group = await Group.findOne({ groupCode });
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    group.cart.push(item);
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get group details
router.get("/:groupCode", async (req, res) => {
  try {
    const group = await Group.findOne({ groupCode: req.params.groupCode });
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
