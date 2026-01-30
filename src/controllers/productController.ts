// src/controllers/productController.ts
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ฟังก์ชันสำหรับดึงสินค้าทั้งหมด
export const getProducts = async (req: Request, res: Response) => {
  try {
    // 1. สั่ง Prisma ให้ไปดึงข้อมูลจากตาราง Product
    const products = await prisma.product.findMany({
      orderBy: {
        name: "asc", // เรียงตามชื่อ ก-ฮ
      },
    });

    // 2. ส่งข้อมูลกลับไปให้คนเรียก (Flutter/Postman) เป็น JSON
    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "ดึงข้อมูลไม่สำเร็จ" });
  }
};
