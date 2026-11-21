
export const subscriptions = [
  {
    id: 1,
    company_package_plan_id: 1,
    
    price: 250000,
    discount: 0,
    total: 250000,

    contract_date: "2026-01-01",
    expire_on: "2027-01-01",

    status: "active",

    created_at: "2026-01-01T09:00:00",
    updated_at: "2026-01-01T09:00:00",
  },
  {
    id: 2,
    company_package_plan_id: 1,

    price: 180000,
    discount: 10000,
    total: 170000,

    contract_date: "2026-03-15",
    expire_on: "2027-03-15",

    status: "active",

    created_at: "2026-03-15T10:30:00",
    updated_at: "2026-03-15T10:30:00",
  },
  {
    id: 3,
    company_package_plan_id: 2,

    price: 120000,
    discount: 0,
    total: 120000,

    contract_date: "2026-11-01",
    expire_on: "2027-11-01",

    status: "pending",

    created_at: "2026-11-01T08:30:00",
    updated_at: "2026-11-01T08:30:00",
  },
  {
    id: 4,
    company_package_plan_id: 3,

    price: 300000,
    discount: 20000,
    total: 280000,

    contract_date: "2025-01-01",
    expire_on: "2026-01-01",

    status: "expired",

    created_at: "2025-01-01T09:00:00",
    updated_at: "2026-01-01T09:00:00",
  },
  {
    id: 5,
    company_package_plan_id: 4,

    price: 200000,
    discount: 0,
    total: 200000,

    contract_date: "2026-06-01",
    expire_on: "2027-06-01",

    status: "cancelled",

    created_at: "2026-06-01T11:00:00",
    updated_at: "2026-07-01T14:00:00",
  },
];
