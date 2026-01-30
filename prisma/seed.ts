// prisma/seed.ts
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Start seeding...");

  // ลบข้อมูลเก่าทิ้งก่อน (Reset)
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  // สร้างสินค้าตัวอย่าง 3 เมนู
  await prisma.product.createMany({
    data: [
      {
        id: "prod-001", // Fix ID ไว้เลย จะได้จำง่ายๆ ตอนยิง API
        name: "Pad Thai (ผัดไทย)",
        price: 80.0,
        stock: 100, // มี 100 จาน
      },
      {
        id: "prod-002",
        name: "Tom Yum Kung (ต้มยำกุ้ง)",
        price: 150.0,
        stock: 50,
      },
      {
        id: "prod-003",
        name: "Coke (โค้ก)",
        price: 20.0,
        stock: 200,
      },
    ],
  });

  console.log("✅ Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
