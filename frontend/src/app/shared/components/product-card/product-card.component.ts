import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CheckoutModalService } from '../../../core/services/checkout-modal.service';
import { Product } from '../../../core/models/product.model';
import { PricePipe } from '../../pipes/price.pipe';
import { BadgeComponent } from '../badge/badge.component';
import { ButtonComponent } from '../button/button.component';
import { GlassCardComponent } from '../glass-card/glass-card.component';

@Component({
  selector: 'sn-product-card',
  standalone: true,
  imports: [RouterLink, PricePipe, BadgeComponent, ButtonComponent, GlassCardComponent],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  private readonly checkoutModal = inject(CheckoutModalService);

  product = input.required<Product>();

  buyNow(): void {
    this.checkoutModal.open(this.product());
  }
}
