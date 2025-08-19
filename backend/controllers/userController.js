// controllers/userController.js
import User from "../models/User.js";

export const getMySoftware = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("softwareAccess");
    res.json({
      user: {
        id: user._id,
        name: user.name,     // ✅ makes sure `userData.user.name` exists
        email: user.email,
      },
      allowedSoftware: user.softwareAccess
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
