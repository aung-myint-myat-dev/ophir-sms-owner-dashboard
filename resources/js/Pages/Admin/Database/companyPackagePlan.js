export const companyModulePackagePlans = [
  {
    id: 1,
    company_id: 1,
    module_package_plan_id: 1,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "active",
  },
  {
    id: 2,
    company_id: 1,
    module_package_plan_id: 28,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "active",
  },

  {
    id: 3,
    company_id: 2,
    module_package_plan_id: 21,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "pending",
  },
  {
    id: 4,
    company_id: 2,
    module_package_plan_id: 6,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "pending",
  },

  {
    id: 5,
    company_id: 3,
    module_package_plan_id: 1,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "expiring_soon",
  },
  {
    id: 6,
    company_id: 3,
    module_package_plan_id: 26,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "expiring_soon",
  },
  {
    id: 7,
    company_id: 3,
    module_package_plan_id: 32,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "expired",
  },

  {
    id: 8,
    company_id: 4,
    module_package_plan_id: 27,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "cancelled",
  },
  {
    id: 9,
    company_id: 5,
    module_package_plan_id: 80,
    subscripted_at: "22-Oct-2026",
    expired_at: "2-Nov-2027",
    status: "expired",
  },
];

export const getSubscriptionStatus = (subscription) => {
  if (subscription.status === "cancelled") {
    return "cancelled";
  }

  if (subscription.status === "pending") {
    return "pending";
  }

  const now = new Date();
  const expiredAt = new Date(subscription.expired_at);

  if (expiredAt < now) {
    return "expired";
  }

  const daysLeft = Math.ceil(
    (expiredAt - now) / (1000 * 60 * 60 * 24)
  );

  if (daysLeft <= 30) {
    return "expiring_soon";
  }

  return "active";
};