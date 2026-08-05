import { Component, effect, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CheckoutModalService } from '../../../core/services/checkout-modal.service';
import { CheckoutService, type PaymentProvider } from '../../../core/services/checkout.service';
import { COUNTRIES } from '../../constants/countries';
import { PricePipe } from '../../pipes/price.pipe';
import { ButtonComponent } from '../button/button.component';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../logo/logo.component';

type Step = 'details' | 'payment' | 'success' | 'error';

// Client UI demo: shows a card-entry form instead of the real TapTapUp /
// Google Pay providers. No card field is ever read, stored, or sent
// anywhere — the "processing" step is a timer, not a network call.
// Set to false to restore the real payment-provider flow below.
const DEMO_CHECKOUT_MODE = true;
const DEMO_PROCESSING_MS = 120000;

@Component({
  selector: 'sn-checkout-modal',
  standalone: true,
  imports: [ReactiveFormsModule, PricePipe, ButtonComponent, IconComponent, LogoComponent],
  templateUrl: './checkout-modal.component.html',
})
export class CheckoutModalComponent {
  protected readonly modal = inject(CheckoutModalService);
  private readonly checkoutService = inject(CheckoutService);
  private readonly fb = inject(FormBuilder);

  protected readonly demoMode = DEMO_CHECKOUT_MODE;
  protected readonly countries = COUNTRIES;
  protected readonly step = signal<Step>('details');
  protected readonly errorMessage = signal('');
  protected readonly paymentError = signal('');
  protected readonly submittingDetails = signal(false);
  protected readonly submittingPayment = signal(false);
  protected readonly selectedPaymentMethod = signal<PaymentProvider>('taptapup');

  private orderId: string | null = null;

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    country: ['United States', [Validators.required]],
  });

  // Demo-only card form. Values are never read outside of validity checks —
  // nothing here is persisted, logged, or transmitted.
  readonly demoCardForm = this.fb.nonNullable.group({
    cardHolder: ['', [Validators.required]],
    cardNumber: ['', [Validators.required]],
    expiry: ['', [Validators.required]],
    cvv: ['', [Validators.required]],
    billingEmail: [''],
  });

  constructor() {
    effect(() => {
      if (this.modal.activeProduct()) {
        this.resetState();
      }
    });
  }

  close(): void {
    this.modal.close();
  }

  backToDetails(): void {
    this.step.set('details');
    this.paymentError.set('');
  }

  submitDetails(): void {
    const product = this.modal.activeProduct();
    if (!product || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submittingDetails.set(true);
    this.errorMessage.set('');
    const { email, country } = this.form.getRawValue();

    this.checkoutService.createOrder({ slug: product.slug, email, country }).subscribe({
      next: (res) => {
        this.orderId = res.orderId;
        this.step.set('payment');
        this.submittingDetails.set(false);
      },
      error: (err) => {
        this.submittingDetails.set(false);
        this.step.set('error');
        this.errorMessage.set(
          err?.error?.message ?? 'Checkout is not available right now. Please try again shortly.',
        );
      },
    });
  }

  selectPaymentMethod(provider: PaymentProvider): void {
    this.selectedPaymentMethod.set(provider);
    this.paymentError.set('');
  }

  continuePayment(): void {
    if (!this.orderId || this.submittingPayment()) {
      return;
    }

    this.submittingPayment.set(true);
    this.paymentError.set('');

    this.checkoutService.createPaymentSession(this.orderId, this.selectedPaymentMethod()).subscribe({
      next: (res) => {
        window.location.href = res.checkoutUrl;
      },
      error: (err) => {
        this.submittingPayment.set(false);
        this.paymentError.set(
          err?.error?.message ?? 'Your payment session could not be created. Please try again.',
        );
      },
    });
  }

  submitDemoCard(): void {
    if (this.submittingPayment() || this.demoCardForm.invalid) {
      this.demoCardForm.markAllAsTouched();
      return;
    }

    this.submittingPayment.set(true);
    setTimeout(() => {
      this.submittingPayment.set(false);
      this.step.set('success');
    }, DEMO_PROCESSING_MS);
  }

  private resetState(): void {
    this.step.set('details');
    this.errorMessage.set('');
    this.paymentError.set('');
    this.submittingDetails.set(false);
    this.submittingPayment.set(false);
    this.selectedPaymentMethod.set('taptapup');
    this.orderId = null;
    this.form.reset({ email: '', country: 'United States' });
    this.demoCardForm.reset({ cardHolder: '', cardNumber: '', expiry: '', cvv: '', billingEmail: '' });
  }
}
