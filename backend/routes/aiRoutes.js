const express = require("express");
const axios = require("axios");
const router = express.Router();

// AI Recommendation Endpoint
router.post("/recommend", async (req, res) => {
  try {
    const { orders } = req.body;

    const response = await axios.post("http://localhost:8000/recommend", {
      orders
    });

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "AI service not responding" });
  }
});

module.exports = router;
