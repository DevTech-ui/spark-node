import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { IconComponent, IconName } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface Feature {
  icon: IconName;
  title: string;
  description: string;
  glow: 'spark' | 'node';
}

interface Stat {
  value: string;
  label: string;
}

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

interface Step {
  index: string;
  title: string;
  description: string;
}

interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

@Component({
  selector: 'sn-home',
  standalone: true,
  imports: [
    RouterLink,
    ButtonComponent,
    BadgeComponent,
    GlassCardComponent,
    ProductCardComponent,
    SectionHeadingComponent,
    RevealOnScrollDirective,
    IconComponent,
  ],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly productService = inject(ProductService);

  protected readonly featuredProducts = signal<Product[]>([]);
  protected readonly loadingFeatured = signal(true);

  ngOnInit(): void {
    this.seo.update({
      title: 'Premium web templates for your next project',
      description:
        'Assist Node is a marketplace of premium, fully-coded web templates — SaaS marketing sites, admin dashboards, landing pages, and more. Pay once, own it forever.',
      path: '/',
    });

    this.productService.list().subscribe({
      next: (products) => {
        this.featuredProducts.set(products.filter((p) => p.featured).slice(0, 3));
        this.loadingFeatured.set(false);
      },
      error: () => this.loadingFeatured.set(false),
    });
  }

  protected readonly logos = ['Northwind', 'Lucent', 'Vertex', 'Halcyon', 'Fable', 'Orbital'];

  protected readonly features: Feature[] = [
    {
      icon: 'zap',
      title: 'Fully coded, not just designed',
      description: 'Every template ships as production-ready code — no plugins, no page builders, just clean markup.',
      glow: 'spark',
    },
    {
      icon: 'shield',
      title: 'Commercial license included',
      description: 'Use any template on unlimited personal or client projects — the license is yours from day one.',
      glow: 'node',
    },
    {
      icon: 'layers',
      title: 'Design source included',
      description: 'Most templates ship with the original Figma file, so your design team can iterate freely.',
      glow: 'spark',
    },
    {
      icon: 'chart',
      title: 'Lifetime updates',
      description: 'Framework upgrades and bug fixes are free, forever — no subscriptions, no renewal fees.',
      glow: 'node',
    },
    {
      icon: 'plug',
      title: 'Built on modern stacks',
      description: 'HTML, React, Next.js, and Vue versions — pick the stack your team already ships with.',
      glow: 'spark',
    },
    {
      icon: 'users',
      title: 'Real support, real humans',
      description: 'Stuck on setup? Our team answers implementation questions — we build these templates ourselves.',
      glow: 'node',
    },
  ];

  protected readonly steps: Step[] = [
    {
      index: '01',
      title: 'Browse the library',
      description: 'Filter by category and stack to find the template that fits your next project.',
    },
    {
      index: '02',
      title: 'Buy once',
      description: 'A single payment, no subscription. Checkout takes less than a minute.',
    },
    {
      index: '03',
      title: 'Download and ship',
      description: 'Get instant access to the source files and start customizing right away.',
    },
  ];

  protected readonly stats: Stat[] = [
    { value: '9,400+', label: 'Templates sold' },
    { value: '24', label: 'Templates in the library' },
    { value: '4.9/5', label: 'Average buyer rating' },
    { value: '< 60s', label: 'Average checkout time' },
  ];

  protected readonly team: TeamMember[] = [
    { name: 'Numan Ahmad', role: 'Co-founder & CEO', initials: 'NA' },
    { name: 'Muhammad zahid khubaib', role: 'Head of Engineering', initials: 'MZK' },
    { name: 'Usman ali', role: 'Head of Design', initials: 'UA' },
    { name: 'Junaid rehan', role: 'Head of Customer Success', initials: 'JR' },
    { name: 'Saif Ali', role: 'Staff Engineer, Platform', initials: 'SA' },
  ];

  protected readonly testimonials: Testimonial[] = [
    {
      quote:
        'We shipped our client\'s marketing site in an afternoon instead of two weeks. The code quality is genuinely production-ready.',
      name: 'Ayesha Malik',
      role: 'Founder, Northwind Studio',
      initials: 'AM',
    },
    {
      quote:
        'Orbit Admin saved us from building an internal dashboard from scratch. Clean components, easy to theme.',
      name: 'Bilal Ahmed',
      role: 'Staff Engineer, Lucent',
      initials: 'BA',
    },
    {
      quote:
        'Lifetime updates is the detail that sold me. We bought once and it still gets framework upgrades a year later.',
      name: 'Hira Sheikh',
      role: 'Design Lead, Vertex Labs',
      initials: 'HS',
    },
  ];
}
