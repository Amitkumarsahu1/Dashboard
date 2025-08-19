// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const generateToken = (id, role) => {
//   return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "1d" });
// };

// export const register = async (req, res) => {
//   try {
//     const { name, email, phone, password } = req.body;
//     const exists = await User.findOne({ email });
//     if (exists) return res.status(400).json({ error: "Email already registered" });

//     const hashed = await bcrypt.hash(password, 10);
//     const user = await User.create({ name, email, phone, password: hashed });
//     res.status(201).json({ message: "User registered", user });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ error: "User not found" });

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.status(400).json({ error: "Invalid credentials" });

//     const token = generateToken(user._id, user.role);
//     res.json({ token, user });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };
// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";


// ✅ Register function
export const register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // check if user already exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "user", // default role
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Login function (with hardcoded admin)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Hardcoded Admin Login
    if (email === "admin@example.com" && password === "admin") {
      const token = jwt.sign(
        { id: "hardcoded-admin-id", role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        token,
        user: {
          id: "hardcoded-admin-id",
          name: "Super Admin",
          email: "admin@example.com",
          role: "admin",
        },
      });
    }

    // ✅ Normal user login
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// new code here
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password"); // don't send password
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};
