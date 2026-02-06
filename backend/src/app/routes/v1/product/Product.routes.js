const express = require('express');
const {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
    getDeletedProducts,
    restoreProduct,
    permanentDeleteProduct
} = require('../../../controllers/v1/product/Product.controller');
const { 
    validateObjectId, 
    validateProductInput, 
    validateProductUpdate 
} = require('../../../middleware/Validation.middleware');
const upload = require('../../../middleware/Upload.middleware');

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/:id', validateObjectId, getProductById);

// Product CRUD routes with file upload
router.post('/', upload.single('image'), validateProductInput, createProduct);
router.put('/:id', validateObjectId, upload.single('image'), validateProductUpdate, updateProduct);
router.delete('/:id', validateObjectId, deleteProduct);

// Soft delete management routes
router.get('/deleted/all', getDeletedProducts);
router.patch('/:id/restore', validateObjectId, restoreProduct);
router.delete('/:id/permanent', validateObjectId, permanentDeleteProduct);

module.exports = router;