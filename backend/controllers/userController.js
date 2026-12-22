const User = require("../models/User");

// get Route to get all users in the MongoDB database
const getProfile = async (req, res) => {

    try {

        console.log("Authenticated User:", req.user);

        console.log("User ID:", req.user?.id);

        const user = await User.findById(
            req.user.id
        ).select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found",
                userId: req.user.id
            });

        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.log("Get Profile Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

};

// DELETE route to remove user in the MongoDB (database) using this business logic with the user name 
const deleteUser = async (req, res) => {

    try {
        const userName = req.params.name;

        // Deletes the first document(user details) matching the name
        const deletedUser = await User.deleteOne({ name: userName });

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        // returns Success response successfully
        res.status(200).json({
            success: true,
            message: "User deleted Successfully",
            user: deletedUser
        })

    } catch (error) {
        // Handle malformed ObjectIDs or database connection errors
        res.status(500).json({ message: "Server error", error: error.message });
    }

}

// Find user by username and apply modifications and update the user details
const updateProfile = async (
    req,
    res
) => {
    const {
        name,
        targetRole,
        experience,
        skills,
    } = req.body;

    const user =
        await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                targetRole,
                experience,
                skills,
            },
            {
                new: true,
            }
        ).select("-password");

    res.json({
        success: true,
        user,
    });
};


module.exports = {
    getProfile,
    deleteUser,
    updateProfile
}