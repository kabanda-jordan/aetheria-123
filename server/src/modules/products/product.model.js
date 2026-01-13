const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: { type: String, required: true },
    images: [{ type: String }],
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date },
    sku: { type: String, unique: true }
}, {
    timestamps: true
});

// Middleware to prevent fetching deleted products by default
productSchema.pre(/^find/, function (next) {
    this.find({ isDeleted: { $ne: true } });
    next();
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
