const express = require("express");

const router = express.Router();

const {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// GET ALL
router.get("/", getApplications);

// GET SINGLE
router.get("/:id", getApplicationById);

// POST
router.post("/", createApplication);

// PUT
router.put("/:id", updateApplication);

// DELETE
router.delete("/:id", deleteApplication);

module.exports = router;