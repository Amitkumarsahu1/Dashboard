// import Software from "../models/Software.js";
// import User from "../models/User.js";

// // Add software
// export const addSoftware = async (req, res) => {
//   try {
//     const { name, description, url } = req.body;
//     const software = await Software.create({ name, description, url, createdBy: req.user._id });
//     res.status(201).json(software);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// // Grant access
// export const grantAccess = async (req, res) => {
//   try {
//     const { userId, softwareId } = req.body;
//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ error: "User not found" });

//     if (!user.softwareAccess.includes(softwareId)) {
//       user.softwareAccess.push(softwareId);
//       await user.save();
//     }

//     res.json({ message: "Access granted", user });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// // Revoke access
// export const revokeAccess = async (req, res) => {
//   try {
//     const { userId, softwareId } = req.body;
//     const user = await User.findById(userId);
//     if (!user) return res.status(404).json({ error: "User not found" });

//     user.softwareAccess = user.softwareAccess.filter(id => id.toString() !== softwareId);
//     await user.save();

//     res.json({ message: "Access revoked", user });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// // List all software
// export const getAllSoftware = async (req, res) => {
//   try {
//     const list = await Software.find();
//     res.json(list);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };
// controllers/adminController.js
import Software from "../models/Software.js";
import User from "../models/User.js";

// ✅ Add new software
export const addSoftware = async (req, res) => {
  try {
    const { name, description } = req.body;
    const software = new Software({ name, description });
    await software.save();
    res.status(201).json(software);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get all software (for admin dashboard)
export const getAllSoftware = async (req, res) => {
  try {
    const softwares = await Software.find();
    res.json(softwares);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Grant access to user
export const grantAccess = async (req, res) => {
  try {
    const { userId, softwareId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.softwareAccess.includes(softwareId)) {
      user.softwareAccess.push(softwareId);
      await user.save();
    }

    res.json({ message: "Access granted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Revoke access from user
export const revokeAccess = async (req, res) => {
  try {
    const { userId, softwareId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.softwareAccess = user.softwareAccess.filter(
      (id) => id.toString() !== softwareId
    );
    await user.save();

    res.json({ message: "Access revoked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
