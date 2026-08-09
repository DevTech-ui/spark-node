import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../logo/logo.component';

interface FooterColumn {
  title: string;
  links: { label: string; path: string }[];
}

@Component({
  selector: 'sn-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();

  protected readonly columns: FooterColumn[] = [
    {
      title: 'Templates',
      links: [
        { label: 'Browse all', path: '/templates' },
        { label: 'Why Assist Node', path: '/why-sparknode' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', path: '/about' },
        { label: 'Contact', path: '/contact' },
      ],
    },
    {
      title: 'Account',
      links: [
        { label: 'Sign in', path: '/login' },
        { label: 'Create account', path: '/register' },
      ],
    },
    {
      title: 'Legal',
      links: [{ label: 'Privacy Policy', path: '/privacy-policy' }],
    },
  ];
}
