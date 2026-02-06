const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Product document interface
 * @typedef {Object} IProductDocument
 * @property {string} title - Product title
 * @property {string} description - Product description
 * @property {number} price - Product price
 * @property {number} rating - Product rating (0-5)
 * @property {string} image - Product image URL
 * @property {Date} createdAt - Document creation date
 * @property {Date} updatedAt - Document update date
 */

const productSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Product title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    description: {
        type: String,
        required: [true, 'Product description is required'],
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },
    rating: {
        type: Number,
        default: 0,
        min: [0, 'Rating cannot be less than 0'],
        max: [5, 'Rating cannot be more than 5']
    },
    image: {
        type: String,
        required: [true, 'Product image is required']
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

// Index for better query performance
productSchema.index({ title: 1 });
productSchema.index({ price: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ isDeleted: 1 });

// Compound index for unique title among non-deleted products
productSchema.index({ title: 1, isDeleted: 1 }, { 
    unique: true,
    partialFilterExpression: { isDeleted: false }
});

module.exports = mongoose.model('Product', productSchema);