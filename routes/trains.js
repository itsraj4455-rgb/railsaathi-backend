
const express = require("express");
const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const query = req.query.query || req.query.q;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please enter train number or train name"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;
    console.log("RailRadar API key loaded:", !!apiKey);

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      "https://api.railradar.in/v1/lookup/search/trains"
    );

    url.searchParams.set("q", query);
    url.searchParams.set("limit", "10");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Train search failed",
      error: error.message
    });
  }
});

router.get("/live", async (req, res) => {
  try {
    const number = req.query.number;

    if (!number) {
      return res.status(400).json({
        success: false,
        message: "Please enter train number"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      `https://api.railradar.in/v1/trains/${encodeURIComponent(number)}/live`
    );

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Live train status failed",
      error: error.message
    });
  }
});

router.get("/pnr", async (req, res) => {
  try {
    const pnr = req.query.number;

    if (!pnr || !/^\d{10}$/.test(pnr)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit PNR number"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = `https://api.railradar.in/v1/pnr/${pnr}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "PNR status failed",
      error: error.message
    });
  }
});

router.get("/schedule", async (req, res) => {
  try {
    const number = req.query.number;

    if (!number) {
      return res.status(400).json({
        success: false,
        message: "Please enter train number"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      `https://api.railradar.in/v1/trains/${encodeURIComponent(number)}`
    );

    url.searchParams.set("lang", "hi");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Train schedule failed",
      error: error.message
    });
  }
});

router.get("/station-live", async (req, res) => {
  try {
    const code = req.query.code;

    if (!code || !/^[a-zA-Z0-9]{1,10}$/.test(code)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid station code"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      `https://api.railradar.in/v1/stations/${encodeURIComponent(code)}/live`
    );

    url.searchParams.set("hours", "4");
    url.searchParams.set("lang", "hi");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Station live status failed",
      error: error.message
    });
  }
});

router.get("/coaches", async (req, res) => {
  try {
    const number = req.query.number;

    if (!number) {
      return res.status(400).json({
        success: false,
        message: "Please enter train number"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      `https://api.railradar.in/v1/trains/${encodeURIComponent(number)}/coaches`
    );

    url.searchParams.set("lang", "hi");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Coach position failed",
      error: error.message
    });
  }
});

router.get("/route", async (req, res) => {
  try {
    const number = req.query.number;

    if (!number) {
      return res.status(400).json({
        success: false,
        message: "Please enter train number"
      });
    }

    const apiKey = process.env.RAILRADAR_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "RailRadar API key is missing"
      });
    }

    const url = new URL(
      `https://api.railradar.in/v1/trains/${encodeURIComponent(number)}/route`
    );

    url.searchParams.set("format", "geojson");
    url.searchParams.set("stops", "true");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Train route failed",
      error: error.message
    });
  }
});

module.exports = router;


