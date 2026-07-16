import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CreateOrderPayload {
  slug: string;
  email: string;
  country: string;
}

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
}

export interface PayOrderResponse {
  status: 'paid' | 'pending' | 'failed';
  orderId: string;
}

export type PaymentProvider = 'taptapup' | 'google-pay';

export interface CreatePaymentSessionResponse {
  provider: PaymentProvider;
  checkoutUrl: string;
}

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly http = inject(HttpClient);

  createOrder(payload: CreateOrderPayload): Observable<CreateOrderResponse> {
    return this.http.post<CreateOrderResponse>(`${environment.apiUrl}/checkout/order`, payload);
  }

  payOrder(orderId: string, sourceId: string): Observable<PayOrderResponse> {
    return this.http.post<PayOrderResponse>(`${environment.apiUrl}/checkout/pay`, { orderId, sourceId });
  }

  createPaymentSession(
    orderId: string,
    provider: PaymentProvider,
  ): Observable<CreatePaymentSessionResponse> {
    return this.http.post<CreatePaymentSessionResponse>(`${environment.apiUrl}/checkout/session`, {
      orderId,
      provider,
    });
  }
}
