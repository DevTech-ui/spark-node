import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { IconComponent, IconName } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

interface Value {
  icon: IconName;
  title: string;
  description: string;
}

interface TeamMember {
  name: string;
  role: string;
  initials: string;
}

@Component({
  selector: 'sn-about',
  standalone: true,
  imports: [
    RouterLink,
    ButtonComponent,
    GlassCardComponent,
    IconComponent,
    SectionHeadingComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './about.component.html',
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'About us',
      description:
        'Assist Node is built by a small, remote-first team obsessed with shipping templates that are as clean under the hood as they look in the preview.',
      path: '/about',
    });
  }

  protected readonly values: Value[] = [
    {
      icon: 'shield',
      title: 'Code quality first',
      description: 'A template only earns its price if the code holds up in a real project. We design for the codebase, not just the screenshot.',
    },
    {
      icon: 'chart',
      title: 'Radical transparency',
      description: 'Every template page shows exactly what\'s included — no surprise upsells after checkout.',
    },
    {
      icon: 'users',
      title: 'Built with our users',
      description: 'Every new template starts with a conversation about what builders are actually struggling to find.',
    },
  ];

  protected readonly team: TeamMember[] = [
    { name: 'Lena Voss', role: 'Co-founder & CEO', initials: 'LV' },
    { name: 'Marcus Chen', role: 'Co-founder & CTO', initials: 'MC' },
    { name: 'Aisha Rahman', role: 'Head of Engineering', initials: 'AR' },
    { name: 'Theo Bergström', role: 'Head of Design', initials: 'TB' },
    { name: 'Nadia Osei', role: 'Head of Customer Success', initials: 'NO' },
    { name: 'Jonas Lindqvist', role: 'Staff Engineer, Platform', initials: 'JL' },
  ];
}
