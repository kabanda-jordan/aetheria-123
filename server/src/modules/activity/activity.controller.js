const asyncHandler = require('express-async-handler');
const prisma = require('../../config/prisma');

// @desc    Get recent activity logs
// @route   GET /api/activity
const getActivityLogs = asyncHandler(async (req, res) => {
    const logs = await prisma.activityLog.findMany({
        take: 10,
        orderBy: {
            timestamp: 'desc'
        },
        include: {
            user: {
                select: {
                    name: true,
                    role: {
                        select: { name: true }
                    }
                }
            }
        }
    });

    res.json(logs);
});

module.exports = { getActivityLogs };
