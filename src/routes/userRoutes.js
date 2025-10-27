const express = require("express");
const router = express.Router();
const protect = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");
const {
    adminDashboard,
    moderatorPanel,
    userProfile
} = require("../controllers/userController");

router.get("/admin", protect, authorizeRoles("Admin"), adminDashboard);
router.get("/moderator", protect, authorizeRoles("Moderator"), moderatorPanel);
router.get("/profile", protect, authorizeRoles("User", "Admin", "Moderator"), userProfile);

module.exports = router;
