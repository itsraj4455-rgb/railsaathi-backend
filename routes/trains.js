const express = require("express");
const router = express.Router();

// Train search endpoint
router.get("/search", async (req, res) => {
  const query = req.query.query;

  if (!query) {
    return res.status(400).json({
      success: false,
      message: "Please enter train number or train name"
    });
  }

  res.json({
    success: true,
    message: "Train search API is ready for integration",
    searchQuery: query,
    data: []
  });
});

module.exports = router;
