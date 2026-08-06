const express = require("express");
const { registerUser, loginUser, logoutUser } = require("../controllers/authController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { registerValidationRules, loginValidationRules, validate } = require("../middleware/validator");

const router = express.Router();

router.route("/register").post(registerValidationRules(), validate, registerUser);
router.route("/login").post(loginValidationRules(), validate, loginUser);

// Secured routes
router.route("/logout").post(verifyJWT, logoutUser);

module.exports = router;
