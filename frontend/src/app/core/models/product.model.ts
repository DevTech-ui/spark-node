export type ProductCategory =
  | 'SaaS Marketing'
  | 'Admin Dashboard'
  | 'Landing Page'
  | 'Website'
  | 'Portfolio'
  | 'Documentation';

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  priceCents: number;
  category: ProductCategory;
  techStack: string[];
  features: string[];
  demoUrl: string;
  featured: boolean;
}
