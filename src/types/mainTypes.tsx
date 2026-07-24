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