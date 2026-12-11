import { mockArticles, mockCategories, mockProducts } from '../data/mockData';
import type { Article, Category, Product } from '../types/catalog';

// Async service layer structured to mirror future WordPress REST API integration.
export const catalogService = {
  async getCategories(): Promise<Category[]> {
    return Promise.resolve(mockCategories);
  },

  async getProducts(): Promise<Product[]> {
    return Promise.resolve(mockProducts);
  },

  async getFeaturedProducts(): Promise<Product[]> {
    return Promise.resolve(mockProducts.filter((product) => product.isFeatured));
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Promise.resolve(mockProducts.find((product) => product.slug === slug));
  },

  async getArticles(): Promise<Article[]> {
    return Promise.resolve(mockArticles);
  },

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    return Promise.resolve(mockArticles.find((article) => article.slug === slug));
  },
};
