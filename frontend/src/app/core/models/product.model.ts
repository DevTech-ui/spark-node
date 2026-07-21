export type ProductCategory =
  | 'SaaS Marketing'
  | 'Admin Dashboard'
  | 'Landing Page'
  | 'Website'
  | 'Portfolio'
  | 'Documentation'
  | 'Angular App'
  | 'Node.js API'
  | 'WordPress Theme'
  | 'Tailwind UI Kit'
  | 'E-commerce'
  | 'Mobile App';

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
  imageUrl: string;
  featured: boolean;
}
