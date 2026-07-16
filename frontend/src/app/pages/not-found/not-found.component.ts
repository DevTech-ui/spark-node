import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'sn-not-found',
  standalone: true,
  imports: [RouterLink, ButtonComponent],
  template: `
    <section class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div class="absolute inset-0 -z-10 bg-spark-radial"></div>
      <p class="font-display text-8xl font-bold text-gradient">404</p>
      <h1 class="mt-4 text-2xl font-semibold">This page went off the workflow</h1>
      <p class="mt-3 max-w-sm text-[rgb(var(--sn-text-muted))]">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <a routerLink="/" class="mt-8">
        <sn-button variant="primary" size="lg">Back to home</sn-button>
      </a>
    </section>
  `,
})
export class NotFoundComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Page not found',
      description: 'The page you are looking for could not be found.',
      path: '/404',
    });
  }
}
