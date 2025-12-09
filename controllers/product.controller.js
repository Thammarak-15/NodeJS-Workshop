const Product = require('../models/product.model');

exports.getAllProducts = async (req, res) => {
    try {

        const products = await Product.find({});
        
        res.status(200).json({ 
            status: 200, 
            message: "Successfully retrieved all products.", 
            data: products 
        });
    } catch (error) {
        console.error("Error retrieving products:", error);
        res.status(500).json({ status: 500, message: "Server error retrieving products." });
    }
};

exports.getProductById = async (req, res) => { 
    try {

        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ status: 404, message: "Product not found." });
        }
        
        res.status(200).json({ 
            status: 200, 
            message: "Successfully retrieved product.", 
            data: product 
        });
    } catch (error) {

        if (error.kind === 'ObjectId') {
            return res.status(400).json({ status: 400, message: "Invalid product ID format." });
        }
        res.status(500).json({ status: 500, message: "Server error retrieving product." });
    }
};


exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        
        res.status(201).json({ 
            status: 201, 
            message: "Product created successfully.", 
            data: newProduct 
        });
    } catch (error) {

        res.status(400).json({ status: 400, message: error.message });
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const updatedProduct = await Product.findByIdAndUpdate(productId, req.body, { 
            new: true, 
            runValidators: true 
        });

        if (!updatedProduct) {
            return res.status(404).json({ status: 404, message: "Product not found." });
        }

        res.status(200).json({ 
            status: 200, 
            message: "Product updated successfully.", 
            data: updatedProduct 
        });
    } catch (error) {
        res.status(400).json({ status: 400, message: error.message });
    }
};


exports.deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const deletedProduct = await Product.findByIdAndDelete(productId);

        if (!deletedProduct) {
            return res.status(404).json({ status: 404, message: "Product not found." });
        }

        res.status(200).json({ 
            status: 200, 
            message: "Product deleted successfully.",
            data: deletedProduct
        });
    } catch (error) {
        res.status(500).json({ status: 500, message: "Server error deleting product." });
    }
};