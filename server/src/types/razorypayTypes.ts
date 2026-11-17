interface RazorpayEntity<T> {
  entity: T;
}

interface RazorpayWebhook<T> {
  entity: "event";
  account_id?: string;
  event: string;
  contains?: string[];
  payload: T;
  created_at: number;
}

export type SubscriptionWhTypes = RazorpayWebhook<{
  subscription: RazorpayEntity<{
    id: string;
    plan_id: string;
    status: string;
    customer_id: string | null;
    start_at: number | null;
    end_at: number | null;
    current_start: number;
    current_end: number;

  }>;
}>;
