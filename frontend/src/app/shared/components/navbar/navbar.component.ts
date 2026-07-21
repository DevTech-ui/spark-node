import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ButtonComponent } from '../button/button.component';
import { LogoComponent } from '../logo/logo.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'sn-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LogoComponent, ThemeToggleComponent, ButtonComponent],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  protected readonly auth = inject(AuthService);
  protected readonly isScrolled = signal(false);
  protected readonly isMobileOpen = signal(false);

  protected readonly links: NavLink[] = [
    { label: 'Templates', path: '/templates' },
    { label: 'Why Assist Node', path: '/why-sparknode' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 12);
  }

  toggleMobile(): void {
    this.isMobileOpen.update((v) => !v);
  }

  closeMobile(): void {
    this.isMobileOpen.set(false);
  }
}
