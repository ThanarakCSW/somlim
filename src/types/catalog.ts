export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  imageUrl: string;
  categorySlug: string;
  categoryName: string;
  tiktokUrl: string;
  isFeatured: boolean;
  format?: string;
  weight?: string;
  inStock?: boolean;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  publishedAt: string;
  readTime?: string;
}
