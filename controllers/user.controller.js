const User = require('../models/user.model');

exports.approveUser = async (req, res) => {
    try {
        const userId = req.params.id;
        

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ status: 404, message: "User not found." });
        }
        
        if (user.isApproved === true) {
             return res.status(400).json({ status: 400, message: "User is already approved." });
        }

        user.isApproved = true;
        await user.save();
        
        res.status(200).json({
            status: 200,
            message: `User ${user.email} has been approved. They can now log in.`,
            data: { id: user._id, email: user.email, isApproved: user.isApproved }
        });

    } catch (error) {
        console.error("Approval Error:", error);
        res.status(500).json({ status: 500, message: "Server error during user approval." });
    }
};