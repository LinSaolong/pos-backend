// src/routes/orderRoutes.ts
import { Router } from "express";
import { syncOrder } from "../controllers/orderController";

const router = Router();

// POST /api/orders/sync
router.post("/sync", syncOrder);

export default router;
