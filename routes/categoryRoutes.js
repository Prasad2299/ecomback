const express = require('express');
const { createCategoryController, getAllCategoriesController, singleCategoryController, updateCategoryController, deleteCategoryController } = require('../controllers/categoryController');
const { requireSignin, isAdmin } = require('../middlewares/authMiddleware');

const router = express.Router()

router.post("/create-category",requireSignin,isAdmin,createCategoryController)
router.get("/getallcategories",getAllCategoriesController)
router.get("/single-category/:slug",singleCategoryController)
router.put("/update-category/:id",requireSignin,isAdmin,updateCategoryController)
router.delete("/delete-category/:id",requireSignin,isAdmin,deleteCategoryController)


module.exports = router;