const express = require("express");
const router = express.Router();
const {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
  userProfile,
} = require("../controllers/user");
const { authenticate } = require("../middlewares/authorization");
const {
  registerValidation,
  verifyEmailValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
} = require("../middlewares/validation");

router.post("/register", registerValidation, register);
router.post("/verify-email", verifyEmailValidation, verifyEmail);
router.post("/login", loginValidation, login);
router.post("/forgot-password", forgotPasswordValidation, forgotPassword);
router.post("/reset-password", resetPasswordValidation, resetPassword);
router.get("/me", authenticate, userProfile);

module.exports = router;
