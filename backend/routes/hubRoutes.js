
const express = require("express");
const router = express.Router();

const { getHubs, toggleHubStatus } = require("../controllers/hubController");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

router.get("/", getHubs);

router.patch("/:id", authGuard, authorize("agent"), toggleHubStatus);

module.exports = router;
