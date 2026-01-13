const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, upload.array('images', 5), (req, res) => {
    if (!req.files || req.files.length === 0) {
        res.status(400);
        throw new Error('No files uploaded');
    }

    const paths = req.files.map(file => `/${file.path.replace(/\\/g, '/')}`);
    res.json({
        message: 'Media uploaded successfully',
        urls: paths
    });
});

module.exports = router;
