const express = require('express');
const router = express.Router();
const { getActivityLogs } = require('./activity.controller');
const { protect } = require('../../middlewares/auth.middleware');

router.get('/', protect, getActivityLogs);

module.exports = router;
