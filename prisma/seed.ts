import { PrismaClient, UserRole, ProductStatus } from "../src/generated/prisma"
import crypto from "crypto"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting product seed...")

  // Delete existing records in child-to-parent order
  await prisma.review.deleteMany()
  await prisma.transaction.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.product.deleteMany()
  await prisma.seller.deleteMany()
  await prisma.user.deleteMany()

  // 1. Create 5 Unique Sellers
  const sellersData = [
    { name: "TechZone Kenya", storeName: "TechZone Store", phone: "+254711111111" },
    { name: "Apex Auto Parts", storeName: "Apex Motors", phone: "+254722222222" },
    { name: "Urban Trends", storeName: "Urban Fashion", phone: "+254733333333" },
    { name: "Home & Living HQ", storeName: "Home Essentials", phone: "+254744444444" },
    { name: "SoundBox Electronics", storeName: "SoundBox Audio", phone: "+254755555555" },
  ]

  const createdSellers = []

  for (let i = 0; i < sellersData.length; i++) {
    const data = sellersData[i]
    const user = await prisma.user.create({
      data: {
        id: crypto.randomUUID(),
        name: data.name,
        email: `seller${i + 1}@uzabuy.com`,
        role: UserRole.SELLER,
        phone: data.phone,
        sellerProfile: {
          create: {
            id: crypto.randomUUID(),
            storeName: data.storeName,
            phoneNumber: data.phone,
            verified: true,
          },
        },
      },
      include: {
        sellerProfile: true,
      },
    })
    createdSellers.push(user.sellerProfile!)
  }

  // 2. Create 5 Products (1 for each seller)
  const products = [
    {
      title: 'MacBook Pro 14" M2 Pro (16GB / 512GB)',
      description: "Space Gray, lightly used. Battery capacity at 97%. Comes with original charger.",
      price: 185000,
      category: "Electronics",
      condition: "Like New",
      sellerId: createdSellers[0].id,
      images: [
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800", isPrimary: true },
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=800", isPrimary: false },
      ],
    },
    {
      title: "3-inch Stainless Steel Cat-Back Exhaust System",
      description: "Direct fit performance exhaust system for 2006-2007 Impreza models. Deep boxer rumble.",
      price: 48000,
      category: "Automotive",
      condition: "Brand New",
      sellerId: createdSellers[1].id,
      images: [
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=800", isPrimary: true },
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=800", isPrimary: false },
      ],
    },
    {
      title: "Nike Air Jordan 1 Retro High OG ('Chicago')",
      description: "Size US 10. Classic colorway, deadstock with original box.",
      price: 24500,
      category: "Fashion",
      condition: "Brand New",
      sellerId: createdSellers[2].id,
      images: [
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800", isPrimary: true },
      ],
    },
    {
      title: "De'Longhi Dedicated Espresso Machine",
      description: "15-bar pump espresso and cappuccino maker. Stainless steel finish.",
      price: 32000,
      category: "Home & Kitchen",
      condition: "Like New",
      sellerId: createdSellers[3].id,
      images: [
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800", isPrimary: true },
      ],
    },
    {
      title: "Sony WH-1000XM5 Noise Canceling Headphones",
      description: "Silver finish. 30-hour battery life with active noise cancellation. Full packaging included.",
      price: 39500,
      category: "Audio",
      condition: "Brand New",
      sellerId: createdSellers[4].id,
      images: [
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800", isPrimary: true },
        { id: crypto.randomUUID(), url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800", isPrimary: false },
      ],
    },
  ]

  for (const item of products) {
    await prisma.product.create({
      data: {
        id: crypto.randomUUID(),
        title: item.title,
        description: item.description,
        price: item.price,
        currency: "KES",
        category: item.category,
        condition: item.condition,
        status: ProductStatus.AVAILABLE,
        sellerId: item.sellerId,
        images: {
          create: item.images,
        },
      },
    })
  }

  console.log("✅ Successfully seeded 5 products across 5 unique sellers!")
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error("❌ Seeding error:", e)
    await prisma.$disconnect()
    process.exit(1)
  })