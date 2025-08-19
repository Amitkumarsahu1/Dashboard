import express from "express";
import { protect, isAdmin } from "../middleware/authMiddleware.js";
import { addSoftware, grantAccess, revokeAccess, getAllSoftware } from "../controllers/adminController.js";

const router = express.Router();

router.post("/software", protect, isAdmin, addSoftware);
router.get("/software", protect, isAdmin, getAllSoftware);
router.post("/grant", protect, isAdmin, grantAccess);
router.post("/revoke", protect, isAdmin, revokeAccess);
// router.get("/users", getAllUsers);

export default router;
