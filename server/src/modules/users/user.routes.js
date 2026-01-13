const express = require('express');
const router = express.Router();
const { authUser, registerUser } = require('./user.controller');

router.post('/', registerUser);
router.post('/login', authUser);

module.exports = router;
