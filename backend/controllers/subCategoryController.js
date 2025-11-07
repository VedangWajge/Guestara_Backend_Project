const SubCategory = require('../models/SubCategory');
const Category = require('../models/Category');

// @desc    Create a new subcategory
// @route   POST /api/subcategories
// @access  Public
const createSubCategory = async (req, res) => {
  try {
    const { name, image, description, category, taxApplicability, tax } = req.body;

    // Validation
    if (!name || !image || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, description, and category are required'
      });
    }

    // Check if category exists
    const parentCategory = await Category.findById(category);
    if (!parentCategory) {
      return res.status(404).json({
        success: false,
        message: 'Parent category not found'
      });
    }

    // Check if subcategory with same name already exists in this category
    const existingSubCategory = await SubCategory.findOne({ 
      name: name.trim(),
      category: category
    });
    if (existingSubCategory) {
      return res.status(400).json({
        success: false,
        message: 'SubCategory with this name already exists in this category'
      });
    }

    // Set defaults from parent category if not provided
    const finalTaxApplicability = taxApplicability !== undefined 
      ? taxApplicability 
      : parentCategory.taxApplicability;
    const finalTax = tax !== undefined ? tax : parentCategory.tax;

    const subCategory = await SubCategory.create({
      name: name.trim(),
      image: image.trim(),
      description: description.trim(),
      category: category,
      taxApplicability: finalTaxApplicability,
      tax: finalTaxApplicability ? finalTax : undefined
    });

    // Populate category for response
    await subCategory.populate('category');

    res.status(201).json({
      success: true,
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating subcategory',
      error: error.message
    });
  }
};

// @desc    Get all subcategories
// @route   GET /api/subcategories
// @access  Public
const getAllSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find()
      .populate('category')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subcategories',
      error: error.message
    });
  }
};

// @desc    Get all subcategories under a category
// @route   GET /api/subcategories/category/:categoryId
// @access  Public
const getSubCategoriesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Check if category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    const subCategories = await SubCategory.find({ category: categoryId })
      .populate('category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subcategories',
      error: error.message
    });
  }
};

// @desc    Get subcategory by ID or name
// @route   GET /api/subcategories/:identifier
// @access  Public
const getSubCategoryByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    // Check if identifier is a valid MongoDB ObjectId
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    
    let subCategory;
    if (isObjectId) {
      subCategory = await SubCategory.findById(identifier).populate('category');
    } else {
      subCategory = await SubCategory.findOne({ name: identifier }).populate('category');
    }

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }

    res.status(200).json({
      success: true,
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subcategory',
      error: error.message
    });
  }
};

// @desc    Update subcategory
// @route   PUT /api/subcategories/:id
// @access  Public
const updateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image, description, category, taxApplicability, tax } = req.body;

    // Check if subcategory exists
    let subCategory = await SubCategory.findById(id);
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }

    // If category is being updated, verify it exists
    if (category && category !== subCategory.category.toString()) {
      const parentCategory = await Category.findById(category);
      if (!parentCategory) {
        return res.status(404).json({
          success: false,
          message: 'Parent category not found'
        });
      }
    }

    // If name is being updated, check for duplicates
    const finalCategoryId = category || subCategory.category;
    if (name && name.trim() !== subCategory.name) {
      const existingSubCategory = await SubCategory.findOne({ 
        name: name.trim(),
        category: finalCategoryId,
        _id: { $ne: id }
      });
      if (existingSubCategory) {
        return res.status(400).json({
          success: false,
          message: 'SubCategory with this name already exists in this category'
        });
      }
    }

    // Update fields
    if (name) subCategory.name = name.trim();
    if (image) subCategory.image = image.trim();
    if (description) subCategory.description = description.trim();
    if (category) subCategory.category = category;
    if (taxApplicability !== undefined) subCategory.taxApplicability = taxApplicability;
    if (tax !== undefined) subCategory.tax = tax;

    // If taxApplicability is false, remove tax
    if (subCategory.taxApplicability === false) {
      subCategory.tax = undefined;
    }

    await subCategory.save();
    await subCategory.populate('category');

    res.status(200).json({
      success: true,
      data: subCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating subcategory',
      error: error.message
    });
  }
};

module.exports = {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdOrName,
  updateSubCategory
};
