const express = require('express');
const router = express.Router();
const {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdOrName,
  searchItemsByName,
  updateItem
} = require('../controllers/itemController');

// Routes for items
router.post('/', createItem);
router.get('/search', searchItemsByName); // Must be before /:identifier route
router.get('/category/:categoryId', getItemsByCategory);
router.get('/subcategory/:subCategoryId', getItemsBySubCategory);
router.get('/', getAllItems);
router.get('/:identifier', getItemByIdOrName);
router.put('/:id', updateItem);

module.exports = router;
