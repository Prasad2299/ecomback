const jwt = require("jsonwebtoken");
const authModel = require("../models/authModel");

const requireSignin =async (req, res, next) => {
  try {
    const decode = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET_KEY
    );

    console.log("decode",decode);
    // const userInfo = await authModel.findById({_id:decode.id})
    // req.user = userInfo;

    req.user = decode;
    console.log(req.user)
    next();
  } catch (error) {
    console.log(error);
  }
};

const isAdmin = async (req, res, next) => {
  try {
    // const user = await authModel.findById(req.user._id);
    
    const user = await authModel.findById(req.user.id);

    if (user.role !== 1) {
      return res.status(401).json({
        success: false,
        message: "Not an unauthorized user",
      });
    } else {
      next();
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = {requireSignin,isAdmin}