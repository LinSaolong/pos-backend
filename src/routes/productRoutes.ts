// src/routes/productRoutes.ts
import { Router } from "express";
import { getProducts } from "../controllers/productController";

const router = Router();

// เมื่อมีคนยิง GET มาที่ / (ซึ่งจะต่อท้าย /api/products อีกที)
// ให้เรียกฟังก์ชัน getProducts ทำงาน
router.get("/", getProducts);

export default router;
