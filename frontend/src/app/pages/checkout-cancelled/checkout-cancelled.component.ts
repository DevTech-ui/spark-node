import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'sn-checkout-cancelled',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  template: `
    <section class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div class="absolute inset-0 -z-10 bg-spark-radial"></div>
      <h1 class="font-display text-3xl font-bold sm:text-4xl">Checkout cancelled</h1>
      <p class="mt-3 max-w-md text-[rgb(var(--sn-text-muted))]">
        No charge was made. You can pick up right where you left off whenever you're ready.
      </p>
      <a routerLink="/templates" class="mt-8">
        <sn-button variant="primary" size="lg">Back to templates</sn-button>
      </a>
    </section>
  `,
})
export class CheckoutCancelledComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Checkout cancelled',
      description: 'Your Assist Node checkout was cancelled — no charge was made.',
      path: '/checkout/cancelled',
    });
  }
}
