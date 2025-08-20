const { hashPassword, comparePassword } = require("../helpers/authHelper");
const authModel = require("../models/authModel");
const jwt = require("jsonwebtoken");

const createUserController = async (req, res) => {
  try {
    const { name, email, password, address, phone, answer } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Name is required!",
      });
    }
    if (!email) {
      return res.status(400).json({
        message: "Email is required!",
      });
    }
    if (!password) {
      return res.status(400).json({
        message: "Password is required!",
      });
    }
    if (!address) {
      return res.status(400).json({
        message: "Address is required!",
      });
    }
    if (!phone) {
      return res.status(400).json({
        message: "Phone is required!",
      });
    }
    if (!answer) {
      return res.status(400).json({
        message: "Answer is required!",
      });
    }

    const existingUser = await authModel.findOne({ email });

    if (existingUser) {
      return res.status(200).json({
        success: true,
        message: "User is already exist,please login",
      });
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await new authModel({
      name,
      email,
      password: hashedPassword,
      address,
      phone,
      answer,
    }).save();

    return res.status(200).json({
      success: true,
      message: "User created successfully!",
      newUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: " Internal server error!",
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email or password is required!",
      });
    }
    const user = await authModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email is not registered!",
      });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Invalid password!",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      success: true,
      message: "User login successfully!",
      user: {
        name: user.name,
        email: user.email,
        address: user.address,
        phone: user.phone,
        answer: user.answer,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

const testController = async (req, res) => {
  res.status(200).json({
    message: "test controller!",
  });
};

const forgotPasswordController = async (req, res) => {
  try {
    const { email, answer, newPassword } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required!",
      });
    }
    if (!newPassword) {
      return res.status(400).json({
        success: false,
        message: "Password is required!",
      });
    }
    if (!answer) {
      return res.status(400).json({
        success: false,
        message: "Answer is required!",
      });
    }

    const user = await authModel.findOne({ email, answer });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Incorrect email or answer!",
      });
    }

    const hashed = await hashPassword(newPassword);
    await authModel.findByIdAndUpdate(user._id, { password: hashed });
    return res.status(200).json({
      success: true,
      message: "Password reset succesfully!",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong!",
    });
  }
};

const getAllUserController = async(req,res)=>{
  try {
    const users = await authModel.find({});
    return res.status(200).json({
      success:true,
      message:'Got all the Users',
      users
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success:false,
      message:'Internal server error'
    })
  }
}
// token is generated to chekcing whether user login
module.exports = {
  createUserController,
  loginController,
  testController,
  forgotPasswordController,
  getAllUserController
};
