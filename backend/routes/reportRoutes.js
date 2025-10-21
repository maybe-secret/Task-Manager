const express = require("express");
const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { exportTaskReport, exportUsersReport } = require("../controllers/reportController");

const router = express.Router();

router.get("/export/tasks", protect, adminOnly, exportTaskReport); // Export all tasks as Excel/PDF
router.get("/export/users", protect, exportUsersReport); // Export user-task report

module.exports = router;