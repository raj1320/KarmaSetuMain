const { body } = require("express-validator");

module.exports.serviceProviderValidationRules = [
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
  
  body("State")
    .notEmpty()
    .trim()
    .withMessage("Address is required "),

  body("District")
    .notEmpty()
    .trim()
    .withMessage("Address is required "),
    
  body("Local")
    .notEmpty()
    .trim()
    .withMessage("Address is required "),  
    
  body("experience")
    .notEmpty()
    .trim()
    .withMessage("Experience is required")
    .isFloat({ min: 0 })
    .withMessage("Experience must be a positive number"),  

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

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

  body("profileImage")
    .optional()
    .isString()
    .withMessage("Invalid image URL"),

  body("serviceName")
    .notEmpty()
    .withMessage("Service name is required")
    .isString()
    .withMessage("Service name must be a valid string"),

  body("pricingModel")
    .notEmpty()
    .withMessage("Pricing model is required")
    .isIn(["Hourly", "Fixed"])
    .withMessage("Pricing model must be one of: Hourly, Fixed"),

  body("price")
    .notEmpty()
    .withMessage("Price is required for Hourly or Fixed pricing models")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
];

module.exports.serviceProviderValidationRulesLogin = [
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
];
