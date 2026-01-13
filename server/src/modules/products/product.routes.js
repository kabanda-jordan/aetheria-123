const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require('./product.controller');
const { protect, admin, seller } = require('../../middlewares/auth.middleware');

router.route('/')
    .get(getProducts)
    .post(protect, seller, createProduct); // Only Sellers and Admins can create

router.route('/:id')
    .patch(protect, seller, updateProduct) // Owners (Sellers) or Admins (logic in controller)
    .delete(protect, admin, deleteProduct); // Only Admins can delete/archive

module.exports = router;
