const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Home route
app.get("/", (req, res) => {
  res.status(200).send("Job Application Backend is Running");
});

// Application API
app.use("/api/applications", applicationRoutes);

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});