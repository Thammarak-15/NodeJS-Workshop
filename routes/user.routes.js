const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth');
const isAdmin = require('../middleware/isAdmin'); 


router.put('/:id/approve', authMiddleware, isAdmin, userController.approveUser);

module.exports = router;