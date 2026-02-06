const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Address document interface
 * @typedef {Object} IAddressDocument
 * @property {string} userId - Reference to user ID
 * @property {string} fullName - Full name for delivery
 * @property {string} phone - Primary phone number
 * @property {string} [altPhone] - Alternate phone number
 * @property {string} addressLine1 - Primary address line
 * @property {string} [addressLine2] - Secondary address line
 * @property {string} city - City name
 * @property {string} state - State name
 * @property {string} country - Country name
 * @property {string} pincode - Postal code
 * @property {string} addressType - Address type (Home, Work, Other)
 * @property {boolean} isDefault - Default address flag
 * @property {Object} [location] - GPS coordinates
 * @property {Date} [createdAt] - Document creation date
 * @property {Date} [updatedAt] - Document update date
 */

const addressSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    phone: {
        type: String,
        required: true,
        trim: true,
        match: [/^\+?[\d\s-()]+$/, 'Please enter a valid phone number']
    },
    altPhone: {
        type: String,
        trim: true,
        match: [/^\+?[\d\s-()]+$/, 'Please enter a valid alternate phone number']
    },
    addressLine1: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    addressLine2: {
        type: String,
        trim: true,
        maxlength: 200
    },
    city: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    state: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    country: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50,
        default: 'India'
    },
    pincode: {
        type: String,
        required: true,
        trim: true,
        match: [/^\d{6}$/, 'Please enter a valid 6-digit pincode']
    },
    addressType: {
        type: String,
        enum: ['Home', 'Work', 'Other'],
        required: true,
        default: 'Home'
    },
    isDefault: {
        type: Boolean,
        default: false
    },
    location: {
        lat: {
            type: Number,
            min: -90,
            max: 90
        },
        lng: {
            type: Number,
            min: -180,
            max: 180
        }
    }
}, {
    timestamps: true
});

// Index for better query performance
addressSchema.index({ userId: 1, isDefault: 1 });
addressSchema.index({ userId: 1, addressType: 1 });

// Ensure only one default address per user
addressSchema.pre('save', async function(next) {
    if (this.isDefault && this.isModified('isDefault')) {
        await mongoose.model('Address').updateMany(
            { userId: this.userId, _id: { $ne: this._id } },
            { isDefault: false }
        );
    }
    next();
});

module.exports = mongoose.model('Address', addressSchema);