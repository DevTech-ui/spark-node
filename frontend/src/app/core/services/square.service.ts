import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, inject } from '@angular/core';
import type { SquarePayments } from '../types/square-web-payments-sdk';
import { environment } from '../../../environments/environment';

const SDK_URLS = {
  sandbox: 'https://sandbox.web.squarecdn.com/v1/square.js',
  production: 'https://web.squarecdn.com/v1/square.js',
};

@Injectable({ providedIn: 'root' })
export class SquareService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private paymentsPromise: Promise<SquarePayments | null> | null = null;

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  load(): Promise<SquarePayments | null> {
    if (!this.isBrowser) {
      return Promise.resolve(null);
    }
    if (!environment.squareApplicationId || !environment.squareLocationId) {
      console.error(
        '[SquareService] squareApplicationId / squareLocationId are not set in environment.ts — Google Pay and Cash App Pay cannot initialize.',
      );
      return Promise.resolve(null);
    }
    if (!this.paymentsPromise) {
      this.paymentsPromise = this.loadScript()
        .then(() => {
          if (!window.Square) {
            return null;
          }
          return window.Square.payments(environment.squareApplicationId, environment.squareLocationId);
        })
        .catch((err) => {
          console.error('[SquareService] failed to initialize Square payments', err);
          return null;
        });
    }
    return this.paymentsPromise;
  }

  private loadScript(): Promise<void> {
    if (window.Square) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = this.document.createElement('script');
      script.src = SDK_URLS[environment.squareEnvironment];
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load the Square Web Payments SDK'));
      this.document.head.appendChild(script);
    });
  }
}
