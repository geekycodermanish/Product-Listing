const Product = require('../../../models/product/Product.model');
const AppError = require('../../../utils/AppError');
const catchAsync = require('../../../utils/catchAsync');
const ResponseHelper = require('../../../utils/responseHelper');
const MESSAGES = require('../../../constants/messages');

// Get all products (Product Listing API) - only non-deleted products with pagination
const getAllProducts = catchAsync(async (req, res, next) => {
    // Extract pagination parameters from query
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Validate pagination parameters
    if (page < 1) {
        return next(new AppError('Page number must be greater than 0', 400));
    }

    if (limit < 1 || limit > 100) {
        return next(new AppError('Limit must be between 1 and 100', 400));
    }

    // Get total count for pagination info
    const totalProducts = await Product.countDocuments({ isDeleted: false });

    // Get paginated products
    const products = await Product.find({ isDeleted: false })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

    // Calculate pagination info
    const totalPages = Math.ceil(totalProducts / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    const responseData = {
        success: true,
        count: products.length,
        totalCount: totalProducts,
        pagination: {
            currentPage: page,
            totalPages: totalPages,
            limit: limit,
            hasNextPage: hasNextPage,
            hasPrevPage: hasPrevPage,
            nextPage: hasNextPage ? page + 1 : null,
            prevPage: hasPrevPage ? page - 1 : null
        },
        data: products
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.OPERATION_SUCCESS, responseData);
});

// Create a new product
const createProduct = catchAsync(async (req, res, next) => {
    const { title, description, price, rating } = req.body;

    // Basic validation
    if (!title || !description || !price) {
        return next(new AppError('Title, description, and price are required', 400));
    }

    // Check if image file was uploaded
    if (!req.file) {
        return next(new AppError('Product image is required', 400));
    }

    // Check for duplicate title (only among non-deleted products)
    const existingProduct = await Product.findOne({ 
        title: { $regex: new RegExp(`^${title.trim()}$`, 'i') }, 
        isDeleted: false 
    });

    if (existingProduct) {
        return next(new AppError('Product with this title already exists', 409));
    }

    // Generate image URL (relative path)
    const imageUrl = `/uploads/products/${req.file.filename}`;

    const product = await Product.create({
        title: title.trim(),
        description,
        price,
        rating,
        image: imageUrl
    });

    return ResponseHelper.success(res, 201, 'Product created successfully', { product });
});

// Get single product by ID - only if not deleted
const getProductById = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const product = await Product.findOne({ _id: id, isDeleted: false }).lean();

    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    return ResponseHelper.success(res, 200, 'Product retrieved successfully', { product });
});

// Update product by ID - only if not deleted
const updateProduct = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const updateData = { ...req.body };

    // If new image file was uploaded, update the image path
    if (req.file) {
        updateData.image = `/uploads/products/${req.file.filename}`;
    }

    // Check for duplicate title if title is being updated
    if (updateData.title) {
        const existingProduct = await Product.findOne({ 
            title: { $regex: new RegExp(`^${updateData.title.trim()}$`, 'i') }, 
            isDeleted: false,
            _id: { $ne: id } // Exclude current product from duplicate check
        });

        if (existingProduct) {
            return next(new AppError('Product with this title already exists', 409));
        }

        updateData.title = updateData.title.trim();
    }

    const product = await Product.findOneAndUpdate(
        { _id: id, isDeleted: false },
        updateData,
        {
            new: true,
            runValidators: true
        }
    );

    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    return ResponseHelper.success(res, 200, 'Product updated successfully', { product });
});

// Soft delete product by ID
const deleteProduct = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const product = await Product.findOneAndUpdate(
        { _id: id, isDeleted: false },
        { 
            isDeleted: true,
            deletedAt: new Date()
        },
        { new: true }
    );

    if (!product) {
        return next(new AppError('Product not found', 404));
    }

    return ResponseHelper.success(res, 200, 'Product deleted successfully', {});
});

// Get all deleted products (for admin purposes) with pagination
const getDeletedProducts = catchAsync(async (req, res, next) => {
    // Extract pagination parameters from query
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Validate pagination parameters
    if (page < 1) {
        return next(new AppError('Page number must be greater than 0', 400));
    }

    if (limit < 1 || limit > 100) {
        return next(new AppError('Limit must be between 1 and 100', 400));
    }

    // Get total count for pagination info
    const totalProducts = await Product.countDocuments({ isDeleted: true });

    // Get paginated deleted products
    const products = await Product.find({ isDeleted: true })
        .sort({ deletedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

    // Calculate pagination info
    const totalPages = Math.ceil(totalProducts / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    const responseData = {
        success: true,
        count: products.length,
        totalCount: totalProducts,
        pagination: {
            currentPage: page,
            totalPages: totalPages,
            limit: limit,
            hasNextPage: hasNextPage,
            hasPrevPage: hasPrevPage,
            nextPage: hasNextPage ? page + 1 : null,
            prevPage: hasPrevPage ? page - 1 : null
        },
        data: products
    };

    return ResponseHelper.success(res, 200, 'Deleted products retrieved successfully', responseData);
});

// Restore deleted product
const restoreProduct = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const product = await Product.findOneAndUpdate(
        { _id: id, isDeleted: true },
        { 
            isDeleted: false,
            deletedAt: null
        },
        { new: true }
    );

    if (!product) {
        return next(new AppError('Deleted product not found', 404));
    }

    return ResponseHelper.success(res, 200, 'Product restored successfully', { product });
});

// Permanently delete product (hard delete)
const permanentDeleteProduct = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const product = await Product.findOneAndDelete({ _id: id, isDeleted: true });

    if (!product) {
        return next(new AppError('Deleted product not found', 404));
    }

    return ResponseHelper.success(res, 200, 'Product permanently deleted', {});
});

module.exports = {
    getAllProducts,
    createProduct,
    getProductById,
    updateProduct,
    deleteProduct,
    getDeletedProducts,
    restoreProduct,
    permanentDeleteProduct
};