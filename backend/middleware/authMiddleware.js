// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// export const protect = async (req, res, next) => {
//   let token;
//   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
//     try {
//       token = req.headers.authorization.split(" ")[1];
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = await User.findById(decoded.id).select("-password");
//       next();
//     } catch (err) {
//       res.status(401).json({ error: "Not authorized, token failed" });
//     }
//   }
//   if (!token) return res.status(401).json({ error: "Not authorized, no token" });
// };

// export const isAdmin = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     next();
//   } else {
//     res.status(403).json({ error: "Admin access required" });
//   }
// };
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const HARDCODED_ADMIN_ID = "hardcoded-admin-id";

export const protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization || "";
    if (!auth.startsWith("Bearer ")) return res.status(401).json({ error: "No token" });

    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // If hardcoded admin, attach a fake user object and continue
    if (decoded.id === HARDCODED_ADMIN_ID && decoded.role === "admin") {
      req.user = { _id: HARDCODED_ADMIN_ID, role: "admin", name: "Super Admin" };
      return next();
    }

    // Normal path: load from DB
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ error: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Not authorized" });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.user?.role === "admin") return next();
  return res.status(403).json({ error: "Admin access required" });
};

