import express from "express";
import { register, login, getAllUsers } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Add this new route for admin
router.get("/users", getAllUsers);

export default router;
