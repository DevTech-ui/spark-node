import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CheckoutModalComponent } from './shared/components/checkout-modal/checkout-modal.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CheckoutModalComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  // Instantiating eagerly applies the persisted theme before first paint.
  private readonly theme = inject(ThemeService);
}
