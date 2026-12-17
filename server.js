const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const trainRoutes = require("./routes/trains");
app.use("/api/trains", trainRoutes);

app.get("/", (req, res) => {
  res.json({
    app: "RailSaathi AI",
    status: "Backend is running",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "RailSaathi AI backend is healthy"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`RailSaathi AI running on port ${PORT}`);
});
