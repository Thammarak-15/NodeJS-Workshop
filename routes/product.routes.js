// routes/product.routes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/auth'); 
const isAdmin = require('../middleware/isAdmin'); 
const orderController = require('../controllers/order.controller');

router.get('/', productController.getAllProducts);

router.post('/', authMiddleware, isAdmin, productController.createProduct);

router.put('/:id', authMiddleware, isAdmin, productController.updateProduct);

router.delete('/:id', authMiddleware, isAdmin, productController.deleteProduct);

router.get('/:id', productController.getProductById);

router.post('/:id/orders', authMiddleware, orderController.createOrder);

router.get('/:id/orders', authMiddleware, isAdmin, orderController.getOrdersByProduct);


module.exports = router;