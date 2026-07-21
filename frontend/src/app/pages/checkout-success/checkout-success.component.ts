import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'sn-checkout-success',
  standalone: true,
  imports: [RouterLink, ButtonComponent, IconComponent],
  template: `
    <section class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div class="absolute inset-0 -z-10 bg-spark-radial"></div>
      <span class="flex h-16 w-16 items-center justify-center rounded-full bg-node-500/15 text-node-500">
        <sn-icon name="check" class="h-7 w-7" />
      </span>
      <h1 class="mt-6 font-display text-3xl font-bold sm:text-4xl">Thanks for your purchase</h1>
      <p class="mt-3 max-w-md text-[rgb(var(--sn-text-muted))]">
        Check your inbox — we've sent a secure download link and receipt to your email address.
      </p>
      <a routerLink="/templates" class="mt-8">
        <sn-button variant="primary" size="lg">Browse more templates</sn-button>
      </a>
    </section>
  `,
})
export class CheckoutSuccessComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Purchase complete',
      description: 'Your Assist Node template purchase was successful.',
      path: '/checkout/success',
    });
  }
}
