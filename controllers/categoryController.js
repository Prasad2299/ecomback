const slugify = require('slugify')
const categoryModel = require("../models/categoryModel")

const createCategoryController = async(req,res)=>{
  try {
    const {name} = req.body;
    if(!name){
      return res.status(400).json({
        success:false,
        message:'Name is required!'
      })
    }
    const existingCategory = await categoryModel.findOne({name});
    if(existingCategory){
      return res.status(200).json({
        success:true,
        message:'Category is already exists!'
      })
    }
    const category = await new categoryModel({name,slug:slugify(name)}).save();
    return res.status(200).json({
      success:true,
      message:'New category created!',
      category
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success:false,
      message:"Internal server error!"
    })
    
  }
}


const getAllCategoriesController = async(req,res)=>{
  try {
    const categories = await categoryModel.find({});
    return res.status(200).json({
      success:true,
      message:"Got all categories!",
      categories
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success:false,
      message:'Internal server error!'
    })
  }
}

const singleCategoryController = async(req,res)=>{
  try {
    const category = await categoryModel.findOne(req.params);
    return res.status(200).json({
      success:true,
      message:'Got single category',
      category
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success:false,
      message:'Internal server error!'
    })
    
  }
}

const updateCategoryController = async(req,res)=>{
  try {
    const {name} = req.body;
    const{id}=req.params;
    const category = await categoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},{new:true})

    return res.status(200).json({
      success:true,
      message:'Category updated successfully!',
      category
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success:false,
      message:'Internal server error!'
    })
  }
}


const deleteCategoryController = async(req,res)=>{
  try {
    const {id} =req.params;
    await categoryModel.findByIdAndDelete(id);
    return res.status(200).json({
      success:true,
      message:'Deleted category successfylly!'
    })
  } catch (error) {
    return res.status(500).json({
      success:false,
      message:'Internal server error!'
    })
  }
}

module.exports = {createCategoryController,getAllCategoriesController,singleCategoryController,updateCategoryController,deleteCategoryController}