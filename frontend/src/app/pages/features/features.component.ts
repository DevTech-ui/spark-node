import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { IconComponent, IconName } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface FeatureGroup {
  icon: IconName;
  glow: 'spark' | 'node';
  title: string;
  description: string;
  points: string[];
}

@Component({
  selector: 'sn-features',
  standalone: true,
  imports: [
    RouterLink,
    ButtonComponent,
    GlassCardComponent,
    IconComponent,
    SectionHeadingComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './features.component.html',
})
export class FeaturesComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Why Assist Node',
      description:
        'What you get with every Assist Node template — clean production code, design source files, a commercial license, and lifetime updates.',
      path: '/why-sparknode',
    });
  }

  protected readonly groups: FeatureGroup[] = [
    {
      icon: 'zap',
      glow: 'spark',
      title: 'Production-ready code',
      description: "Every template is built the way you'd build it yourself — no shortcuts, no bloat.",
      points: [
        'Semantic, accessible markup out of the box',
        'Componentized structure, not one giant file',
        'Optimized for Lighthouse performance scores',
        'Linted, formatted, and consistently named',
      ],
    },
    {
      icon: 'layers',
      glow: 'node',
      title: 'Design source included',
      description: 'Most templates ship with the original design file so your team can iterate freely.',
      points: [
        'Figma source files for supported templates',
        'Organized layers and reusable design components',
        'Matches the coded version pixel-for-pixel',
        'Easy to reskin for client work',
      ],
    },
    {
      icon: 'chart',
      glow: 'spark',
      title: 'Every stack you ship with',
      description: 'Pick the framework your team already knows — the design stays consistent across all of them.',
      points: [
        'HTML, React, Next.js, and Vue versions',
        'Tailwind CSS for fast, consistent styling',
        'TypeScript-ready where it matters',
        'Framework upgrades included in lifetime updates',
      ],
    },
    {
      icon: 'shield',
      glow: 'node',
      title: 'Support & guarantees',
      description: "Buying a template shouldn't feel risky.",
      points: [
        'Commercial license on every purchase',
        'Implementation support from the team that built it',
        'Lifetime updates at no extra cost',
        'No cash refunds — store credit (points) or a product exchange instead',
      ],
    },
  ];

  protected readonly stacks = [
    'HTML',
    'React',
    'Next.js',
    'Vue',
    'Tailwind CSS',
    'TypeScript',
    'Figma',
    'Framer Motion',
    'Astro',
    'Nuxt',
    'Vite',
    'Alpine.js',
  ];
}
