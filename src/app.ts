// src/app.ts
import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes";
import orderRoutes from "./routes/orderRoutes";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // อนุญาตให้ Flutter ยิงข้าม Domain ได้
app.use(express.json()); // ให้อ่าน JSON Body ได้ (สำหรับ POST)

// Routes Setup
// ถ้า URL ขึ้นต้นด้วย /api/products ให้วิ่งไปดูที่ productRoutes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Test Route (เผื่อเทสเล่นๆ)
app.get("/", (req, res) => {
  res.send("🚀 POS Backend is running!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
