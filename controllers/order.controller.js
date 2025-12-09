const Order = require('../models/order.model');
const Product = require('../models/product.model');

exports.createOrder = async (req, res) => {
    try {
        const productId = req.params.id;
        const { quantity } = req.body;

        const buyerId = req.user.id; 

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ status: 404, message: "Product not found." });
        }

        if (product.stock < quantity) {
            return res.status(400).json({ status: 400, message: `Order quantity (${quantity}) exceeds current stock (${product.stock}).` });
        }

        const totalPrice = product.price * quantity;
        const newOrder = new Order({ productId, buyerId, quantity, totalPrice }); 
        await newOrder.save();

        product.stock -= quantity;
        await product.save();

        res.status(201).json({ 
            status: 201, 
            message: "Order placed successfully and stock updated.", 
            data: newOrder 
        });

    } catch (error) {
        console.error("Error creating order:", error);
        if (error.kind === 'ObjectId') {
            return res.status(400).json({ status: 400, message: "Invalid ID format." });
        }
        res.status(500).json({ status: 500, message: "Server error placing order." });
    }
};


exports.getOrdersByMe = async (req, res) => {
    try {

        const buyerId = req.user.id; 
        
        const orders = await Order.find({ buyerId: buyerId }) 
            .populate('productId', 'name price'); 

        res.status(200).json({ 
            status: 200, 
            message: "Successfully retrieved your orders.", 
            data: orders 
        });
    } catch (error) {
        console.error("Error retrieving user orders:", error);
        res.status(500).json({ status: 500, message: "Server error retrieving orders." });
    }
};


exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({}) 
            .populate('buyerId', 'email name')
            .populate('productId', 'name price');
            
        res.status(200).json({ 
            status: 200, 
            message: "Successfully retrieved all orders.", 
            data: orders 
        });
    } catch (error) {
        console.error("Error retrieving all orders:", error);
        res.status(500).json({ status: 500, message: "Server error retrieving all orders." });
    }
};


exports.getOrdersByProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const orders = await Order.find({ productId: productId })
            .populate('buyerId', 'email')
            .populate('productId', 'name price');

        res.status(200).json({ status: 200, message: "Orders retrieved.", data: orders });
    } catch (error) {
        res.status(500).json({ status: 500, message: "Server error retrieving orders." });
    }
};