export interface InventoryProduct {
  id: string
  title: string
  description: string
  price: number
  currency: string
  category: string
  condition: string
  status: "AVAILABLE" | "SOLD" | "DRAFT" | "ARCHIVED"
  sellerId: string
  createdAt: Date
  updatedAt: Date
  seller: {
    id: string
    storeName: string
    phoneNumber: string
    verified: boolean
    location: string
  }
  images: {
    id: string
    url: string
    isPrimary: boolean
  }[]
  orderItems: {
    id: string
    priceAtTime: number
    quantity: number
  }[]
  reviews: {
    id: string
    rating: number
    comment: string
  }[]
}

export const mockSellerInventory: InventoryProduct[] = [
  {
    id: "prod_101",
    title: "Dell XPS 13 9310 (Core i7 11th Gen, 16GB RAM, 512GB SSD)",
    description: "Slightly used ultraportable laptop in pristine condition. Comes with original 65W Type-C charger.",
    price: 85000,
    currency: "KES",
    category: "Electronics",
    condition: "Like New",
    status: "AVAILABLE",
    sellerId: "seller_001",
    createdAt: new Date("2026-07-15T10:30:00Z"),
    updatedAt: new Date("2026-07-15T10:30:00Z"),
    seller: {
      id: "seller_001",
      storeName: "TechVault Kenya",
      phoneNumber: "+254712345678",
      verified: true,
      location: "Nairobi CBD",
    },
    images: [
      {
        id: "img_01",
        url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
        isPrimary: true,
      },
      {
        id: "img_02",
        url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
        isPrimary: false,
      },
    ],
    orderItems: [],
    reviews: [
      {
        id: "rev_01",
        rating: 5,
        comment: "Laptop is super clean! Exactly as described.",
      },
    ],
  },
  {
    id: "prod_102",
    title: "Sony WH-1000XM4 Noise-Canceling Headphones - Black",
    description: "Mint condition noise-canceling headphones. Battery health is 100%. Soft carrying case included.",
    price: 24500,
    currency: "KES",
    category: "Audio",
    condition: "Like New",
    status: "SOLD",
    sellerId: "seller_001",
    createdAt: new Date("2026-06-20T14:15:00Z"),
    updatedAt: new Date("2026-07-02T09:00:00Z"),
    seller: {
      id: "seller_001",
      storeName: "TechVault Kenya",
      phoneNumber: "+254712345678",
      verified: true,
      location: "Nairobi CBD",
    },
    images: [
      {
        id: "img_03",
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        isPrimary: true,
      },
    ],
    orderItems: [
      {
        id: "ord_item_88",
        priceAtTime: 24500,
        quantity: 1,
      },
    ],
    reviews: [
      {
        id: "rev_02",
        rating: 5,
        comment: "Fast delivery via M-Pesa checkout. Sound quality is top-tier.",
      },
    ],
  },
  {
    id: "prod_103",
    title: "Apple Watch Series 8 GPS 45mm (Midnight Aluminium)",
    description: "Brand new sealed box with official warranty. Unopened.",
    price: 48000,
    currency: "KES",
    category: "Wearables",
    condition: "Brand New",
    status: "AVAILABLE",
    sellerId: "seller_001",
    createdAt: new Date("2026-07-28T08:00:00Z"),
    updatedAt: new Date("2026-07-28T08:00:00Z"),
    seller: {
      id: "seller_001",
      storeName: "TechVault Kenya",
      phoneNumber: "+254712345678",
      verified: true,
      location: "Nairobi CBD",
    },
    images: [
      {
        id: "img_04",
        url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
        isPrimary: true,
      },
    ],
    orderItems: [],
    reviews: [],
  },
  {
    id: "prod_104",
    title: "Logitech MX Master 3S Wireless Mouse",
    description: "Draft listing - missing final product shots before publishing live.",
    price: 12500,
    currency: "KES",
    category: "Accessories",
    condition: "Brand New",
    status: "DRAFT",
    sellerId: "seller_001",
    createdAt: new Date("2026-08-01T11:20:00Z"),
    updatedAt: new Date("2026-08-01T11:20:00Z"),
    seller: {
      id: "seller_001",
      storeName: "TechVault Kenya",
      phoneNumber: "+254712345678",
      verified: true,
      location: "Nairobi CBD",
    },
    images: [],
    orderItems: [],
    reviews: [],
  },
  {
    id: "prod_105",
    title: "Samsung Odyssey G7 27-inch Curved Gaming Monitor",
    description: "Item archived due to stock unavailability from overseas supplier.",
    price: 62000,
    currency: "KES",
    category: "Monitors",
    condition: "Refurbished",
    status: "ARCHIVED",
    sellerId: "seller_001",
    createdAt: new Date("2026-05-10T16:45:00Z"),
    updatedAt: new Date("2026-06-01T12:00:00Z"),
    seller: {
      id: "seller_001",
      storeName: "TechVault Kenya",
      phoneNumber: "+254712345678",
      verified: true,
      location: "Nairobi CBD",
    },
    images: [
      {
        id: "img_05",
        url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800",
        isPrimary: true,
      },
    ],
    orderItems: [],
    reviews: [],
  },
]