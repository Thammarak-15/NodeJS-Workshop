const isAdmin = (req, res, next) => {
    
    if (!req.user) {

    }

    if (req.user && req.user.role === 'admin') { 
        next(); 
    } else {
        res.status(403).json({ 
            status: 403, 
            message: 'Access denied. Admin privileges required for this action.' 
        });
    }
};

module.exports = isAdmin;