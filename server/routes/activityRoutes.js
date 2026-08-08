const express = require("express");

const {
    addActivity,
    getMyActivities
} = require("../controllers/activityController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, addActivity);

router.get("/", protect, getMyActivities);

module.exports = router;