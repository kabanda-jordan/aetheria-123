const asyncHandler = require('express-async-handler');
const Product = require('../models/productModel');
const { cache } = require('../config/redis');

/**
 * 🚀 High-Performance "Social-Scale" CRUD Operations
 */

// @desc    Fetch all products with Redis Caching & Advanced Querying
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const { keyword, category, minPrice, maxPrice, sort, page = 1, limit = 10 } = req.query;

    // Create a unique cache key based on query parameters
    const cacheKey = `products:${JSON.stringify(req.query)}`;

    // 1. Try to get from Cache
    const cachedData = await cache.get(cacheKey);
    if (cachedData) {
        return res.json({ ...cachedData, source: 'cache' });
    }

    // 2. Build Advanced Query (Facebook/Instagram style filtering)
    const query = {};
    if (keyword) query.name = { $regex: keyword, $options: 'i' };
    if (category) query.category = category;
    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Pagination & Sorting logic
    const skip = (Number(page) - 1) * Number(limit);
    const sortBy = sort ? { [sort.split(':')[0]]: sort.split(':')[1] === 'desc' ? -1 : 1 } : { createdAt: -1 };

    const [products, total] = await Promise.all([
        Product.find(query).sort(sortBy).limit(Number(limit)).skip(skip),
        Product.countDocuments(query)
    ]);

    const result = {
        products,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        source: 'database'
    };

    // 3. Save to Cache for 5 minutes
    await cache.set(cacheKey, result, 300);

    res.json(result);
});

const getProductById = asyncHandler(async (req, res) => {
    const cacheKey = `product:${req.params.id}`;

    const cachedProduct = await cache.get(cacheKey);
    if (cachedProduct) return res.json({ ...cachedProduct, source: 'cache' });

    const product = await Product.findById(req.params.id);

    if (product) {
        await cache.set(cacheKey, product, 3600); // Cache for 1 hour
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product (Advanced: Ownership & Media)
// @route   POST /api/products
// @access  Private
const createProduct = asyncHandler(async (req, res) => {
    const { name, price, description, brand, category, countInStock, images } = req.body;

    const product = new Product({
        user: req.user._id,
        name,
        price,
        description,
        brand,
        category,
        countInStock,
        images: images || [],
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Update a product (Advanced: Ownership check & Partial updates)
// @route   PUT /api/products/:id
// @access  Private
const updateProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        // Ownership / Permission check
        if (product.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            res.status(403);
            throw new Error('Not authorized to update this product');
        }

        product.name = req.body.name || product.name;
        product.price = req.body.price || product.price;
        product.description = req.body.description || product.description;
        product.images = req.body.images || product.images;
        product.brand = req.body.brand || product.brand;
        product.category = req.body.category || product.category;
        product.countInStock = req.body.countInStock || product.countInStock;

        const updatedProduct = await product.save();

        // Invalidate cache
        await cache.del(`product:${req.params.id}`);

        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Soft delete a product (Advanced: Non-destructive)
// @route   DELETE /api/products/:id
// @access  Private
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        if (product.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            res.status(403);
            throw new Error('Not authorized to delete this product');
        }

        product.isDeleted = true;
        product.deletedAt = new Date();
        await product.save();

        res.json({ message: 'Product moved to archive (soft deleted)' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Restore a soft-deleted product
// @route   PATCH /api/products/:id/restore
const restoreProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        product.isDeleted = false;
        product.deletedAt = undefined;
        await product.save();
        res.json({ message: 'Product restored' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    restoreProduct
};
