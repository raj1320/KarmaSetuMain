const { validationResult } = require("express-validator");
const UserModel = require("../models/User");
const { cloudinary } = require("../cloudConfig");
const fs = require("fs").promises;

module.exports.register = async function (req, res, next) {
  console.log(req.body);
  try {
    const { firstName, lastName, email, phone, password, location, State, District, Local } = req.body;
    const fullname = { firstName, lastName };
    const Address = { State, District, Local };
    const normalizedEmail = email.toLowerCase();

    const existingUser = await UserModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      if (req.file) {
        await fs.unlink(req.file.path);
      }
      return res.status(400).json({ error: "Email already registered!" });
    }

    const hashPassword = await UserModel.hashPassword(password);

    let profileImage = { filename: "", url: "" };
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "service_providers",
        transformation: [{ width: 200, height: 200, crop: "fill" }, { quality: "auto" }],
      });
      profileImage = { filename: req.file.originalname, url: result.secure_url };
      await fs.unlink(req.file.path);
    }

    const newObj = new UserModel({
      fullname,
      email: normalizedEmail,
      phone,
      password: hashPassword,
      profileImage,
      location,
      Address,
    });

    const Userdb = await newObj.save();
    const token = await Userdb.generateAuthToken();
    res.cookie("token", token);
    const userObject = Userdb.toObject();
    delete userObject.password;
    res.status(200).json({ token, User: userObject, user: userObject });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.login = async function (req, res, next) {
  try {
    const { email, password } = req.body;
    const User = await UserModel.findOne({ email: email.toLowerCase() }).select("+password");
    if (!User) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isMatch = await User.comparepassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = await User.generateAuthToken();
    res.cookie("token", token);
    const userObject = User.toObject();
    delete userObject.password;
    res.status(200).json({ token, User: userObject });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.profile = async function (req, res, next) {
  try {
    // Use req.User set by UserAuth middleware
    const User = req.User; // Capital 'U' matches middleware
    if (!User) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ user: User }); // Return as "user" (lowercase)
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.get_user_profile=async function(req,res,next){
    try{
       const id = req.params.id;
       const user = await UserModel.findById(id);
       if(user){
          res.status(200).json({user});
       } else {
          res.status(404).json({error:"User not found"});
       }
    }catch(e){
      console.log(e);
      res.status(404).json({error:"User not found",e});
    }
}
