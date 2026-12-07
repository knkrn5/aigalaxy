declare global {
  interface RazorpayPaymentResponse {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }

  interface RazorpayCheckoutOptions {
    key: string;
    amount?: number | string;
    order_id?: string;
    subscription_id?: string;
    name?: string;
    description?: string;
    prefill?: {
      name?: string;
      email?: string;
      contact?: string;
    };
    notes?: Record<string, string | number | boolean>;
    handler?: (response: RazorpayPaymentResponse) => void | Promise<void>;
    modal?: {
      ondismiss?: () => void;
    };
  }

  interface RazorpayCheckout {
    open(): void;
    on(
      event: "payment.failed",
      handler: (response: RazorpayPaymentFailureResponse) => void,
    ): void;
  }

  interface RazorpayPaymentFailureResponse {
    error: {
      code?: string;
      description?: string;
      reason?: string;
      source?: string;
      step?: string;
    };
  }

  interface RazorpayConstructor {
    new (options: RazorpayCheckoutOptions): RazorpayCheckout;
  }

  interface GoogleAccountsId {
    initialize(config: Record<string, unknown>): void;
    renderButton(parent: HTMLElement, options: Record<string, unknown>): void;
    disableAutoSelect(): void;
    cancel(): void;
  }

  interface Window {
    // Injected at runtime by the Google Identity Services script (accounts.google.com/gsi/client).
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
    Razorpay: RazorpayConstructor;
  }
}

export {};
