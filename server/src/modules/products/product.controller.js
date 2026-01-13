const asyncHandler = require('express-async-handler');
const prisma = require('../../config/prisma');
const { recordActivity } = require('../activity/activity.service');

// @desc    Fetch all products with advanced filtering
// @route   GET /api/products
const getProducts = asyncHandler(async (req, res) => {
    const { keyword, category, sort } = req.query;

    const where = { isDeleted: false };
    if (keyword) {
        where.name = { contains: keyword, mode: 'insensitive' };
    }
    if (category) {
        where.category = category;
    }

    const orderBy = {};
    if (sort) {
        const [field, order] = sort.startsWith('-') ? [sort.slice(1), 'desc'] : [sort, 'asc'];
        orderBy[field] = order;
    } else {
        orderBy.createdAt = 'desc';
    }

    const products = await prisma.product.findMany({
        where,
        orderBy,
        include: { inventory: true }
    });

    res.json(products);
});

// @desc    Create a product (Advanced: Ownership & SKUs)
const createProduct = asyncHandler(async (req, res) => {
    const { name, price, description, brand, category, countInStock, images, sku } = req.body;

    const product = await prisma.product.create({
        data: {
            name,
            price: parseFloat(price),
            description,
            brand,
            category,
            images: images || [],
            sku: sku || `SKU-${Date.now()}`,
            userId: req.user.id,
            inventory: {
                create: {
                    stockLevel: parseInt(countInStock) || 0
                }
            }
        },
        include: { inventory: true }
    });

    await recordActivity(req.user.id, 'created product', 'product', product.id);
    res.status(201).json(product);
});

// @desc    Update a product (including media uploads)
// @route   PATCH /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
    const product = await prisma.product.findFirst({
        where: { id: req.params.id, isDeleted: false }
    });

    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    // Check ownership or admin
    if (product.userId !== req.user.id && req.user.role !== 'admin') {
        res.status(403);
        throw new Error('Not authorized to update this product');
    }

    const updatedProduct = await prisma.product.update({
        where: { id: req.params.id },
        data: {
            ...(req.body.name && { name: req.body.name }),
            ...(req.body.price && { price: parseFloat(req.body.price) }),
            ...(req.body.description && { description: req.body.description }),
            ...(req.body.brand && { brand: req.body.brand }),
            ...(req.body.category && { category: req.body.category }),
            ...(req.body.images && { images: req.body.images }),
            ...(req.body.status && { status: req.body.status }),
        },
        include: { inventory: true }
    });

    // Update inventory if provided
    if (req.body.countInStock !== undefined) {
        await prisma.inventory.update({
            where: { productId: req.params.id },
            data: { stockLevel: parseInt(req.body.countInStock) }
        });
    }

    await recordActivity(req.user.id, 'updated product', 'product', req.params.id);
    res.json(updatedProduct);
});

// @desc    Soft delete a product
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await prisma.product.findFirst({
        where: { id: req.params.id, isDeleted: false }
    });

    if (product) {
        await prisma.product.update({
            where: { id: req.params.id },
            data: {
                isDeleted: true,
                deletedAt: new Date()
            }
        });

        await recordActivity(req.user.id, 'soft deleted', 'product', req.params.id);
        res.json({ message: 'Product archived successfully' });
    } else {
        res.status(404);
        throw new Error('Product not found or already deleted');
    }
});

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
