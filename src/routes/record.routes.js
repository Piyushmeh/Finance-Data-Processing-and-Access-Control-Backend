import express from "express";
import { createRecord, getRecords } from "../controllers/record.controller.js";
import { auth } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/", auth, allowRoles("admin"), createRecord);
router.get("/", auth, allowRoles("admin", "analyst"), getRecords);

export default router;