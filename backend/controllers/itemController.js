const Item = require('../models/Item');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');

// @desc    Create a new item
// @route   POST /api/items
// @access  Public
const createItem = async (req, res) => {
  try {
    const { 
      name, 
      image, 
      description, 
      category, 
      subCategory, 
      taxApplicability, 
      tax, 
      baseAmount, 
      discount 
    } = req.body;

    // Validation
    if (!name || !image || !description || !category || !baseAmount) {
      return res.status(400).json({
        success: false,
        message: 'Name, image, description, category, and baseAmount are required'
      });
    }

    // Check if category exists
    const parentCategory = await Category.findById(category);
    if (!parentCategory) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // If subCategory is provided, verify it exists and belongs to the category
    if (subCategory) {
      const parentSubCategory = await SubCategory.findById(subCategory);
      if (!parentSubCategory) {
        return res.status(404).json({
          success: false,
          message: 'SubCategory not found'
        });
      }
      if (parentSubCategory.category.toString() !== category) {
        return res.status(400).json({
          success: false,
          message: 'SubCategory does not belong to the specified category'
        });
      }
    }

    // Validation for tax
    const finalTaxApplicability = taxApplicability || false;
    if (finalTaxApplicability && !tax) {
      return res.status(400).json({
        success: false,
        message: 'Tax is required when taxApplicability is true'
      });
    }

    // Validate discount
    if (discount && discount > baseAmount) {
      return res.status(400).json({
        success: false,
        message: 'Discount cannot be greater than base amount'
      });
    }

    // Calculate total amount
    const totalAmount = Math.max(0, baseAmount - (discount || 0));

    const item = await Item.create({
      name: name.trim(),
      image: image.trim(),
      description: description.trim(),
      category: category,
      subCategory: subCategory || undefined,
      taxApplicability: finalTaxApplicability,
      tax: finalTaxApplicability ? tax : undefined,
      baseAmount: baseAmount,
      discount: discount || 0,
      totalAmount: totalAmount
    });

    // Populate category and subcategory for response
    await item.populate('category');
    if (item.subCategory) {
      await item.populate('subCategory');
    }

    res.status(201).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating item',
      error: error.message
    });
  }
};

// @desc    Get all items
// @route   GET /api/items
// @access  Public
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate('category')
      .populate('subCategory')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// @desc    Get all items under a category
// @route   GET /api/items/category/:categoryId
// @access  Public
const getItemsByCategory = async (req, res) => {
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

    const items = await Item.find({ category: categoryId })
      .populate('category')
      .populate('subCategory')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// @desc    Get all items under a subcategory
// @route   GET /api/items/subcategory/:subCategoryId
// @access  Public
const getItemsBySubCategory = async (req, res) => {
  try {
    const { subCategoryId } = req.params;

    // Check if subcategory exists
    const subCategory = await SubCategory.findById(subCategoryId);
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: 'SubCategory not found'
      });
    }

    const items = await Item.find({ subCategory: subCategoryId })
      .populate('category')
      .populate('subCategory')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching items',
      error: error.message
    });
  }
};

// @desc    Get item by ID or name
// @route   GET /api/items/:identifier
// @access  Public
const getItemByIdOrName = async (req, res) => {
  try {
    const { identifier } = req.params;

    // Check if identifier is a valid MongoDB ObjectId
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);
    
    let item;
    if (isObjectId) {
      item = await Item.findById(identifier)
        .populate('category')
        .populate('subCategory');
    } else {
      item = await Item.findOne({ name: identifier })
        .populate('category')
        .populate('subCategory');
    }

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching item',
      error: error.message
    });
  }
};

// @desc    Search items by name
// @route   GET /api/items/search?name=searchTerm
// @access  Public
const searchItemsByName = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Search term (name) is required'
      });
    }

    // Use regex for case-insensitive search
    const searchRegex = new RegExp(name.trim(), 'i');
    
    const items = await Item.find({ 
      name: searchRegex 
    })
      .populate('category')
      .populate('subCategory')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching items',
      error: error.message
    });
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Public
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { 
      name, 
      image, 
      description, 
      category, 
      subCategory, 
      taxApplicability, 
      tax, 
      baseAmount, 
      discount 
    } = req.body;

    // Check if item exists
    let item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // If category is being updated, verify it exists
    const finalCategoryId = category || item.category;
    if (category) {
      const parentCategory = await Category.findById(category);
      if (!parentCategory) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
    }

    // If subCategory is being updated, verify it exists and belongs to category
    const finalSubCategoryId = subCategory !== undefined ? subCategory : item.subCategory;
    if (subCategory !== undefined && subCategory) {
      const parentSubCategory = await SubCategory.findById(subCategory);
      if (!parentSubCategory) {
        return res.status(404).json({
          success: false,
          message: 'SubCategory not found'
        });
      }
      if (parentSubCategory.category.toString() !== finalCategoryId.toString()) {
        return res.status(400).json({
          success: false,
          message: 'SubCategory does not belong to the specified category'
        });
      }
    }

    // Validation for tax
    const finalTaxApplicability = taxApplicability !== undefined ? taxApplicability : item.taxApplicability;
    if (finalTaxApplicability && !tax && !item.tax) {
      return res.status(400).json({
        success: false,
        message: 'Tax is required when taxApplicability is true'
      });
    }

    // Update fields
    if (name) item.name = name.trim();
    if (image) item.image = image.trim();
    if (description) item.description = description.trim();
    if (category) item.category = category;
    if (subCategory !== undefined) item.subCategory = subCategory || undefined;
    if (taxApplicability !== undefined) item.taxApplicability = taxApplicability;
    if (tax !== undefined) item.tax = tax;
    if (baseAmount !== undefined) item.baseAmount = baseAmount;
    if (discount !== undefined) item.discount = discount;

    // If taxApplicability is false, remove tax
    if (item.taxApplicability === false) {
      item.tax = undefined;
    }

    // Validate discount
    const finalBaseAmount = baseAmount !== undefined ? baseAmount : item.baseAmount;
    const finalDiscount = discount !== undefined ? discount : item.discount;
    if (finalDiscount > finalBaseAmount) {
      return res.status(400).json({
        success: false,
        message: 'Discount cannot be greater than base amount'
      });
    }

    // Recalculate total amount (will be done by pre-save hook, but we can also set it here)
    item.totalAmount = Math.max(0, finalBaseAmount - finalDiscount);

    await item.save();
    await item.populate('category');
    if (item.subCategory) {
      await item.populate('subCategory');
    }

    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating item',
      error: error.message
    });
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdOrName,
  searchItemsByName,
  updateItem
};
