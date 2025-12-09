const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1]; 
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = { 
            id: decodedToken.id, 
            role: decodedToken.role,
            isApproved: decodedToken.isApproved 
        };
        
        next(); 

    } catch (error) {
        console.error("Authentication failed:", error);
        res.status(401).json({ status: 401, message: 'Authentication failed. Please provide a valid token.' });
    }
};