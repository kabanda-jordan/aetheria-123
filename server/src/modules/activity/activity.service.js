const prisma = require('../../config/prisma');

const recordActivity = async (userId, action, entityType, entityId) => {
    try {
        await prisma.activityLog.create({
            data: {
                userId,
                action,
                entityType,
                entityId: entityId || 'N/A'
            }
        });
    } catch (error) {
        console.error('Failed to record activity:', error.message);
    }
};

module.exports = { recordActivity };
