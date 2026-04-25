const express = require("express");
const router = express.Router()
const { validationResult } = require("express-validator");
const fs = require("fs").promises;
const UserController = require("../controller/User.controller")
const UserValidator = require("../models/validators/User.Validators")
const UserAuth = require("../Middleware/UserAuth.Middleware")
const multer = require("multer");
const { storage } = require("../cloudConfig");
const Uploads = multer({ storage });

const handleValidationErrors = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() });
  }
  next();
};

router.post("/register", Uploads.single("file"), UserValidator.userValidationRules, handleValidationErrors, UserController.register)
router.post("/login", UserValidator.userValidationRulesLogin, handleValidationErrors, UserController.login)
router.get("/profile",UserAuth.UserAuth,UserController.profile)
router.get("/user-profile/:id",UserController.get_user_profile)
module.exports = router;

// UserValidator.userValidationRules
