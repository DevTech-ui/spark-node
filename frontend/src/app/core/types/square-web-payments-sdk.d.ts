// Minimal ambient types for Square's Web Payments SDK, loaded at runtime via
// <script src="https://[sandbox.]web.squarecdn.com/v1/square.js"> — there is
// no official npm types package for the browser SDK, only the server SDK.
// See https://developer.squareup.com/reference/sdks/web/payments

export {};

declare global {
  interface Window {
    Square?: SquareGlobal;
  }
}

export interface SquareGlobal {
  payments(applicationId: string, locationId: string): SquarePayments;
}

export interface SquarePayments {
  paymentRequest(options: SquarePaymentRequestOptions): SquarePaymentRequest;
  googlePay(paymentRequest: SquarePaymentRequest): Promise<SquarePaymentMethod>;
  cashAppPay(
    paymentRequest: SquarePaymentRequest,
    options: SquareCashAppPayOptions,
  ): Promise<SquareCashAppPay>;
}

export interface SquarePaymentRequestOptions {
  countryCode: string;
  currencyCode: string;
  total: { amount: string; label: string };
}

export type SquarePaymentRequest = unknown;

export interface SquareTokenizeResult {
  status: 'OK' | 'ERROR';
  token?: string;
  errors?: Array<{ message: string }>;
}

export interface SquarePaymentMethod {
  attach(selector: string | HTMLElement): Promise<void>;
  tokenize(): Promise<SquareTokenizeResult>;
  destroy(): Promise<void>;
}

export interface SquareCashAppPayOptions {
  redirectURL: string;
  referenceId?: string;
}

export interface SquareCashAppTokenizationEvent extends Event {
  detail: {
    tokenResult: SquareTokenizeResult;
    error?: unknown;
  };
}

export interface SquareCashAppPay extends SquarePaymentMethod {
  addEventListener(
    event: 'ontokenization',
    handler: (event: SquareCashAppTokenizationEvent) => void,
  ): void;
}
