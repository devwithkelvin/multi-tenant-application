export interface Product {
    name: string,
    productId: string,
    price: number,
    seller: string,
    category: string,
    status: "brand-new" | "second-hand",
    reviews: string[] | any,
    instock: boolean,
    images: string[] | any
}
// ==========================================
// 1. ENUMS
// ==========================================

// export type UserRole = "BUYER" | "SELLER" | "ADMIN";

// export type ProductStatus = "AVAILABLE" | "SOLD" | "DRAFT" | "ARCHIVED";

// export type OrderStatus = "PENDING" | "PAID" | "FULFILLED" | "CANCELLED";

// export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED";

// // ==========================================
// // 2. BASE PRISMA MODEL TYPES
// // ==========================================

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   emailVerified: boolean;
//   image?: string | null;
//   role: UserRole;
//   phone?: string | null;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface Seller {
//   id: string;
//   userId: string;
//   storeName: string;
//   storeBio?: string | null;
//   storeLogo?: string | null;
//   location?: string | null;
//   phoneNumber: string;
//   verified: boolean;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface Product {
//   id: string;
//   title: string;
//   description: string;
//   price: number;
//   currency: string;
//   category: string;
//   condition: string;
//   status: ProductStatus;
//   sellerId: string;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface ProductImage {
//   id: string;
//   url: string;
//   publicId?: string | null;
//   isPrimary: boolean;
//   productId: string;
//   createdAt: Date | string;
// }

// export interface Order {
//   id: string;
//   orderNumber: string;
//   buyerId: string;
//   totalAmount: number;
//   currency: string;
//   status: OrderStatus;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface OrderItem {
//   id: string;
//   orderId: string;
//   productId: string;
//   sellerId: string;
//   priceAtTime: number;
//   quantity: number;
// }

// export interface Transaction {
//   id: string;
//   mpesaReceiptNumber?: string | null;
//   checkoutRequestId?: string | null;
//   userId: string;
//   orderId?: string | null;
//   amount: number;
//   currency: string;
//   paymentMethod: string;
//   status: PaymentStatus;
//   phoneNumber: string;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface Review {
//   id: string;
//   rating: number;
//   comment?: string | null;
//   buyerId: string;
//   productId: string;
//   createdAt: Date | string;
// }

// export interface Session {
//   id: string;
//   expiresAt: Date | string;
//   token: string;
//   createdAt: Date | string;
//   updatedAt: Date | string;
//   ipAddress?: string | null;
//   userAgent?: string | null;
//   userId: string;
// }

// export interface Account {
//   id: string;
//   accountId: string;
//   providerId: string;
//   userId: string;
//   accessToken?: string | null;
//   refreshToken?: string | null;
//   idToken?: string | null;
//   accessTokenExpiresAt?: Date | string | null;
//   refreshTokenExpiresAt?: Date | string | null;
//   scope?: string | null;
//   password?: string | null;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// export interface Verification {
//   id: string;
//   identifier: string;
//   value: string;
//   expiresAt: Date | string;
//   createdAt: Date | string;
//   updatedAt: Date | string;
// }

// // ==========================================
// // 3. COMPOSITE / RELATIONAL TYPES (For UI)
// // ==========================================

// /** Minimal seller payload required for product cards and buyer receipts */
// export type SellerPublicProfile = Pick<
//   Seller,
//   "id" | "storeName" | "storeLogo" | "location" | "phoneNumber" | "verified"
// >;

// /** Product listing format with images and seller info */
// export interface ProductWithDetails extends Product {
//   images: ProductImage[];
//   seller: SellerPublicProfile;
//   _count?: {
//     reviews: number;
//   };
// }

// /** Detailed Order item showing what was bought, images, and the specific seller */
// export interface OrderItemWithDetails extends OrderItem {
//   product: Pick<Product, "id" | "title" | "description" | "category" | "condition"> & {
//     images: ProductImage[];
//   };
//   seller: SellerPublicProfile;
// }

// /** Full Buyer Order history record */
// export interface OrderWithDetails extends Order {
//   items: OrderItemWithDetails[];
//   transactions: Transaction[];
// }

// /** Seller Storefront details with listed products */
// export interface SellerWithStorefront extends Seller {
//   user: Pick<User, "name" | "email" | "image">;
//   products: ProductWithDetails[];
// }

// /** Product Review with buyer info */
// export interface ReviewWithBuyer extends Review {
//   buyer: Pick<User, "id" | "name" | "image">;
// }

// // ==========================================
// // 4. FORM ACTION & API DTO TYPES
// // ==========================================

// /** Input payload when a seller uploads a new product */
// export interface CreateProductInput {
//   title: string;
//   description: string;
//   price: number;
//   currency?: string;
//   category: string;
//   condition: string;
//   images: {
//     url: string;
//     publicId?: string;
//     isPrimary?: boolean;
//   }[];
// }

// /** M-Pesa STK Push Checkout Request Payload */
// export interface MpesaCheckoutInput {
//   phoneNumber: string; // e.g., "254712345678"
//   amount: number;
//   cartItems: {
//     productId: string;
//     sellerId: string;
//     quantity: number;
//     priceAtTime: number;
//   }[];
// }