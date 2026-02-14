import express from "express";
import { getQuotes } from "../controllers/adminController.js";
import { adminAuth } from "../middleware/auth.js";

const router = express.Router();

// All admin routes are protected
router.use(adminAuth);

// Dashboard routes
router.get("/quotes", getQuotes);

export default router;
