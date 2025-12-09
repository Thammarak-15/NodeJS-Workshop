const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth'); 
const isAdmin = require('../middleware/isAdmin'); 


router.get('/', authMiddleware, isAdmin, orderController.getAllOrders); 

router.get('/me/orders', authMiddleware, orderController.getOrdersByMe); 


module.exports = router;