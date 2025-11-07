const Category = require('../models/Category');

// @desc    Create a new category
// @route   POST /api/categories
// @access  Public
const createCategory = async (req, res) => {
  try {
    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    // Validation
    if (!name || !image || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, and description are required'
      });
    }

    if (taxApplicability && (!tax || !taxType)) {
      return res.status(400).json({
        success: false,
        message: 'Tax and taxType are required when taxApplicability is true'
      });
    }

    // Check if category with same name already exists
    const existingCategory = await Category.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: 'Category with this name already exists'
      });
    }

    const category = await Category.create({
      name: name.trim(),
      image: image.trim(),
      description: description.trim(),
      taxApplicability: taxApplicability || false,
      tax: taxApplicability ? tax : undefined,
      taxType: taxApplicability ? taxType : undefined
    });

    res.status(201).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating category',
      error: error.message
    });
  }
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

// @desc    Get category by ID or name
// @route   GET /api/categories/:identifier
// @access  Public
const getCategoryByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    // Check if identifier is a valid MongoDB ObjectId
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    
    let category;
    if (isObjectId) {
      category = await Category.findById(identifier);
    } else {
      category = await Category.findOne({ name: identifier });
    }

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category',
      error: error.message
    });
  }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Public
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    // Check if category exists
    let category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // If name is being updated, check for duplicates
    if (name && name.trim() !== category.name) {
      const existingCategory = await Category.findOne({ name: name.trim() });
      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: 'Category with this name already exists'
        });
      }
    }

    // Validation for tax fields
    const finalTaxApplicability = taxApplicability !== undefined ? taxApplicability : category.taxApplicability;
    if (finalTaxApplicability && (!tax && !category.tax)) {
      return res.status(400).json({
        success: false,
        message: 'Tax is required when taxApplicability is true'
      });
    }

    // Update fields
    if (name) category.name = name.trim();
    if (image) category.image = image.trim();
    if (description) category.description = description.trim();
    if (taxApplicability !== undefined) category.taxApplicability = taxApplicability;
    if (tax !== undefined) category.tax = tax;
    if (taxType) category.taxType = taxType;

    // If taxApplicability is false, remove tax fields
    if (category.taxApplicability === false) {
      category.tax = undefined;
      category.taxType = undefined;
    }

    await category.save();

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating category',
      error: error.message
    });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryByIdOrName,
  updateCategory
};
