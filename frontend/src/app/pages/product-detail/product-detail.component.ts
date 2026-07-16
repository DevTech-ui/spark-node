import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ProductService } from '../../core/services/product.service';
import { CheckoutModalService } from '../../core/services/checkout-modal.service';
import { Product } from '../../core/models/product.model';
import { PricePipe } from '../../shared/pipes/price.pipe';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'sn-product-detail',
  standalone: true,
  imports: [
    RouterLink,
    PricePipe,
    BadgeComponent,
    ButtonComponent,
    GlassCardComponent,
    IconComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly productService = inject(ProductService);
  protected readonly checkoutModal = inject(CheckoutModalService);

  protected readonly product = signal<Product | null>(null);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) {
      this.notFound.set(true);
      this.loading.set(false);
      return;
    }

    this.productService.getBySlug(slug).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
        this.seo.update({
          title: product.name,
          description: product.tagline,
          path: `/templates/${product.slug}`,
        });
      },
      error: () => {
        this.notFound.set(true);
        this.loading.set(false);
      },
    });
  }

  buyNow(): void {
    const product = this.product();
    if (product) {
      this.checkoutModal.open(product);
    }
  }
}
