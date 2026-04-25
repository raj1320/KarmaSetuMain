const express = require("express");
const router = express.Router();
const { validationResult } = require("express-validator");
const fs = require("fs").promises;
const ServiceProviderController = require("../controller/ServiceProvider.controller");
const ServiceProviderValidator = require("../models/validators/ServiceProvider.validators");
const ServiceProviderAuth = require("../Middleware/ServiceProviderAuth.MiddleWare");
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

router.post(
  "/register",
  Uploads.single("file"),
  ServiceProviderValidator.serviceProviderValidationRules,
  handleValidationErrors,
  ServiceProviderController.register
);
router.post(
  "/login",
  ServiceProviderValidator.serviceProviderValidationRulesLogin,
  handleValidationErrors,
  ServiceProviderController.login
);
router.get("/prof2",ServiceProviderAuth.ServiceProviderAuth,ServiceProviderController.prof2)
router.get(
  "/profile/:id",
  
  ServiceProviderController.profile
);
router.post("/add-service",ServiceProviderController.addService);
router.get("/get-service/:id",ServiceProviderController.getService);
router.get("/get-services",ServiceProviderController.getServices);
router.get("/service-providers", ServiceProviderController.getAllServiceProviders);
router.post("/logout", ServiceProviderController.logout);



module.exports = router;
//,Uploads.single("ServiceProvider[profileImage]")
