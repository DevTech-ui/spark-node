import { Component, OnInit, inject, signal } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { ProductService } from '../../core/services/product.service';
import { Product, ProductCategory } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

const CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'SaaS Marketing',
  'Admin Dashboard',
  'Landing Page',
  'Website',
  'Portfolio',
  'Documentation',
  'Angular App',
  'Node.js API',
  'WordPress Theme',
  'Tailwind UI Kit',
  'E-commerce',
  'Mobile App',
];

@Component({
  selector: 'sn-templates',
  standalone: true,
  imports: [ProductCardComponent, SectionHeadingComponent, RevealOnScrollDirective],
  templateUrl: './templates.component.html',
})
export class TemplatesComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly productService = inject(ProductService);

  protected readonly categories = CATEGORIES;
  protected readonly activeCategory = signal<ProductCategory | 'All'>('All');
  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly errored = signal(false);

  ngOnInit(): void {
    this.seo.update({
      title: 'Templates',
      description:
        'Browse Assist Node’s library of premium, fully-coded web templates — SaaS marketing sites, admin dashboards, landing pages, and more.',
      path: '/templates',
    });
    this.loadProducts();
  }

  selectCategory(category: ProductCategory | 'All'): void {
    this.activeCategory.set(category);
    this.loadProducts();
  }

  private loadProducts(): void {
    this.loading.set(true);
    this.errored.set(false);
    const category = this.activeCategory();

    this.productService.list(category === 'All' ? undefined : category).subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.errored.set(true);
        this.loading.set(false);
      },
    });
  }
}
