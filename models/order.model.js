const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    productId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product', 
        required: true
    },
    buyerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    },
    quantity: { 
        type: Number, 
        required: true,
        min: 1
    },
    totalPrice: { 
        type: Number, 
        required: true,
        min: 0
    },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);