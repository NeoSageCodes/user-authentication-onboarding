const express = require("express");
const router = express.Router();
const {
  userOnboarding,
  userProfile,
} = require("../controllers/user");
const { authenticate } = require("../middlewares/authorization");
const { onboardingValidation } = require("../middlewares/validation");
const upload = require("../middlewares/multer"); 

router.patch(
  "/onboarding",
  authenticate,
  upload.single("profilePicture"),
  onboardingValidation,
  userOnboarding,
);
router.get("/profile", authenticate, userProfile);

module.exports = router;
