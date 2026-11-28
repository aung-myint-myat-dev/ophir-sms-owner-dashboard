// Subscription Logs
export const subscriptionLogs = [
  {
    id: 1,
    subscription_id: 1,
    invoice_id: 1,
    action: "new",

    previous_plan_id: null,
    new_plan_id: 1,

    previous_price: null,
    new_price: 1200000,

    previous_duration_months: null,
    new_duration_months: 12,

    previous_expired_at: null,
    new_expired_at: "2027-01-01",

    created_at: "2026-01-01 10:00:00",
  },
  {
    id: 2,
    subscription_id: 2,
    invoice_id: 2,
    action: "new",

    previous_plan_id: null,
    new_plan_id: 2,

    previous_price: null,
    new_price: 500000,

    previous_duration_months: null,
    new_duration_months: 12,

    previous_expired_at: null,
    new_expired_at: "2027-04-01",

    created_at: "2026-04-01 09:30:00",
  },
  {
    id: 3,
    subscription_id: 3,
    invoice_id: 3,
    action: "new",

    previous_plan_id: null,
    new_plan_id: 3,

    previous_price: null,
    new_price: 800000,

    previous_duration_months: null,
    new_duration_months: 12,

    previous_expired_at: null,
    new_expired_at: "2027-02-15",

    created_at: "2026-02-15 14:00:00",
  },
  {
    id: 4,
    subscription_id: 1,
    invoice_id: null,
    action: "upgrade",

    previous_plan_id: 1,
    new_plan_id: 5,

    previous_price: 1200000,
    new_price: 1800000,

    previous_duration_months: 12,
    new_duration_months: 12,

    previous_expired_at: "2027-01-01",
    new_expired_at: "2027-01-01",

    created_at: "2026-06-01 11:00:00",
  },
];