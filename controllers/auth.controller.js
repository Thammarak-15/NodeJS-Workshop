const User = require('../models/user.model'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body; 
        
        if (!email || !password) {
            return res.status(400).json({ status: 400, message: "Email and password are required." });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ status: 400, message: "Email already exists" });
        }

        const passwordString = String(password); 
        const salt = await bcrypt.genSalt(10); 
        const hashedPassword = await bcrypt.hash(passwordString, salt); 

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
    
        });
        await newUser.save();

        res.status(201).json({ 
            status: 201, 
            message: "Registration successful. Your account is pending approval.", 
            data: { 
                id: newUser._id, 
                email: newUser.email,
                role: newUser.role
            } 
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ status: 500, message: "Server error during registration." });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: 400, message: "Email and password are required for login." });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ 
                status: 401, 
                message: "Authentication failed. No account found with this email in the system."
            });
        }
        
        const isMatch = await bcrypt.compare(String(password), user.password);
        if (!isMatch) {
            return res.status(401).json({ status: 401, message: "Invalid email or password" });
        }
        
        if (user.isApproved === false) {
            return res.status(403).json({ 
                status: 403, 
                message: "Access Forbidden. Your account is pending administrator approval." 
            });
        }
 
        const payload = { 
            id: user._id, 
            role: user.role,
            isApproved: user.isApproved 
        };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' }); 


        res.json({
            status: 200,
            message: "Login successful",
            data: { 
                token, 
                user: { 
                    id: user._id, 
                    name: user.name, 
                    role: user.role,
                    isApproved: user.isApproved 
                } 
            }
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ status: 500, message: "Server error during login." });
    }
};