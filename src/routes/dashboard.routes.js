import express from "express";
import { summary, categoryWise } from "../controllers/dashboard.controller.js";
import { auth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/summary", auth, summary);
router.get("/categories", auth, categoryWise);

export default router;