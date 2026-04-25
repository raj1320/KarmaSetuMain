const { body } = require("express-validator");

module.exports.userValidationRules = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required")
    .isAlpha()
    .withMessage("First name must contain only letters"),

  body("lastName")
    .optional({ checkFalsy: true })
    .trim() 
    .isAlpha()
    .withMessage("Last name must contain only letters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

  body("State")
    .notEmpty()
    .trim()
    .withMessage("State is required "),

  body("District")
    .notEmpty()
    .trim()
    .withMessage("District is required "),
    
  body("Local")
    .notEmpty()
    .trim()
    .withMessage("Local is required "),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Phone number must be a valid Indian mobile number"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  body("profileImage").optional().isString().withMessage("Invalid image URL"),
];

module.exports.userValidationRulesLogin=[
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
]
