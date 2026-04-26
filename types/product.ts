export type ProductCategory = "Shoes" | "Watches" | "Bags" | "Accessories";

export type ProductBadge = "New" | "Sale" | "Best Seller";

export type ProductStockStatus = "In stock" | "Low stock" | "Sold out";

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  image: string;
  images?: string[];
  badge?: ProductBadge;
  rating?: number;
  reviewCount?: number;
  sizes?: string[];
  colors?: string[];
  isNew?: boolean;
  stockStatus?: ProductStockStatus;
  featured?: boolean;
};
