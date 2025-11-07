const express = require('express');
const router = express.Router();
const {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdOrName,
  updateSubCategory
} = require('../controllers/subCategoryController');

// Routes for subcategories
router.post('/', createSubCategory);
router.get('/', getAllSubCategories);
router.get('/category/:categoryId', getSubCategoriesByCategory);
router.get('/:identifier', getSubCategoryByIdOrName);
router.put('/:id', updateSubCategory);

module.exports = router;
