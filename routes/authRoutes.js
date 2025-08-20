const express = require("express");
const {
  createUserController,
  loginController,
  testController,
  forgotPasswordController,
  getAllUserController,
} = require("../controllers/authController");
const { requireSignin, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/create-user", createUserController);
router.post("/login-user", loginController);
// router.get("/protected", requireSignin, (req, res) => {
//   res.json({ message: `Welcome ${req.user.name}` });
// });
router.get("/test",requireSignin,isAdmin,testController);
router.post("/forgotpass",forgotPasswordController)

router.get("/userAuth",requireSignin,(req,res)=>{
  return res.status(200).json({
    ok:true
  })
})

router.get("/adminAuth",requireSignin,isAdmin,(req,res)=>{
  return res.status(200).json({
    ok:true
  })
})

router.get("/allusers",getAllUserController);

module.exports = router;
