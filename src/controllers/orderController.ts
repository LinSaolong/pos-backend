// src/controllers/orderController.ts
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ฟังก์ชันสำหรับบันทึกรายการสั่งซื้อ
export const syncOrder = async (req: Request, res: Response) => {
  // รับข้อมูล JSON ที่ส่งมาจาก Flutter/Postman
  const { id, tableId, totalPrice, items } = req.body;

  try {
    // 🔥 เริ่ม Transaction: พื้นที่ปลอดภัย (All or Nothing)
    const result = await prisma.$transaction(async (tx) => {
      // 1. เช็คก่อนว่าบิลนี้เคยส่งมาแล้วหรือยัง? (ป้องกันส่งซ้ำ)
      const existing = await tx.order.findUnique({
        where: { id },
      });

      if (existing) return existing; // ถ้ามีแล้ว ส่งของเดิมกลับไปเลย
      // 2. สร้างบิลขาย (Header)
      const newOrder = await tx.order.create({
        data: {
          id,
          tableId,
          totalPrice,
          status: "PAID",
          orderItems: {
            // สร้างรายการอาหารย่อยๆ (Lines)
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
            })),
          },
        },
      });

      // 3. วนลูปตัดสต็อกทีละรายการ (Stock Deduction)
      for (const item of items) {
        // เช็คของในคลังก่อน
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product || product.stock < item.quantity) {
          throw new Error(`สินค้า ${product?.name ?? item.productId} ของไม่พอ! (เหลือ ${product?.stock})`);
        }

        // ตัดของจริง
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } }, // ลดจำนวนลง
        });
      }
      return newOrder;
    });
    // ถ้าสำเร็จ ส่ง 201 Created
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: "บันทึกไม่สำเร็จ" });
  }
};
