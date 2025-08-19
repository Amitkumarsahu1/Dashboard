import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getMySoftware } from "../controllers/userController.js";

const router = express.Router();

router.get("/software", protect, getMySoftware);

export default router;
