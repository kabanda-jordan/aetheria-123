const asyncHandler = require('express-async-handler');
const prisma = require('../../config/prisma');

// @desc    Get dashboard overview metrics
// @route   GET /api/analytics/overview
const getOverview = asyncHandler(async (req, res) => {
    const totalProducts = await prisma.product.count({
        where: { isDeleted: false }
    });

    const activeProducts = await prisma.product.count({
        where: {
            isDeleted: false,
            status: 'Healthy'
        }
    });

    // Simple threshold check
    const lowStockItems = await prisma.inventory.findMany({
        where: {
            stockLevel: { lte: 10 }
        }
    });

    const revenueData = await prisma.productMetric.aggregate({
        where: {
            metricType: 'revenue',
            timestamp: {
                gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
        },
        _sum: {
            value: true
        }
    });

    res.json({
        totalProducts: totalProducts.toLocaleString(),
        activeStatus: activeProducts.toLocaleString(),
        stockAlerts: lowStockItems.length,
        dailyRevenue: `$${(revenueData._sum.value || 0).toLocaleString()}`
    });
});

module.exports = { getOverview };
