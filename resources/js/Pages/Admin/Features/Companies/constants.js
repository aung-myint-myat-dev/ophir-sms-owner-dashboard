import { BiBox, BiBuilding, BiCreditCard, BiPackage } from "react-icons/bi";

export const subscriptionStats = [
  {
    label: "Active",
    value: 24,
    description: "Active subscriptions",
    className: "bg-emerald-500/5 border-emerald-500/10 text-emerald-600",
    dotClass: "bg-emerald-500",
  },
  {
    label: "Expiring Soon",
    value: 5,
    description: "Within 30 days",
    className: "bg-amber-500/5 border-amber-500/10 text-amber-600",
    dotClass: "bg-amber-500",
  },
  {
    label: "Expired",
    value: 3,
    description: "Expired subscriptions",
    className: "bg-rose-500/5 border-rose-500/10 text-rose-600",
    dotClass: "bg-rose-500",
  },
];

export const purchasedPackagePlans = [
  {
    module: "HR",
    packageName: "Starter",
    planName: "3 Months",
    expireAt: "23-Oct-2026",
    status: "active",
  },
  {
    module: "INV",
    packageName: "Business",
    planName: "6 Months",
    expireAt: "02-Oct-2026",
    status: "expiring_soon",
  },
  {
    module: "ACC",
    packageName: "Enterprise",
    planName: "1 Year",
    expireAt: "23-Oct-2025",
    status: "expired",
  },
];

export const packagePlanStatusConfig = {
  active: {
    label: "Active",
    className: "bg-emerald-500/10 text-emerald-600",
    dotClass: "bg-emerald-500",
  },
  expiring_soon: {
    label: "Expiring Soon",
    className: "bg-amber-500/10 text-amber-600",
    dotClass: "bg-amber-500",
  },
  expired: {
    label: "Expired",
    className: "bg-rose-500/10 text-rose-600",
    dotClass: "bg-rose-500",
  }
};

export const subscriptionHistories = [
  {
    id: 1,
    moduleName: "HR",
    packageName: "Starter",
    planName: "3 Months",
    price: 30000,
    discount: 2000,
    total: 28000,
    subscribed_at: "21-Oct-2026",
  },
  {
    id: 2,
    moduleName: "INV",
    packageName: "Business",
    planName: "6 Months",
    price: 60000,
    discount: 5000,
    total: 55000,
    subscribed_at: "21-Oct-2026",
  },
  {
    id: 3,
    moduleName: "ACC",
    packageName: "Enterprise",
    planName: "1 Year",
    price: 120000,
    discount: 10000,
    total: 110000,
    subscribed_at: "21-Oct-2026",
  },
];

export const CREATE_FORM_STEPS = [
  "select-module",
  "select-package",
  "select-plan",
];

export const FORM_STEP_INFO = [
  { title: "Module", description: "Choose module", icon: BiBox },
  { title: "Package", description: "Choose package", icon: BiPackage },
  { title: "Plan", description: "Subscription plan", icon: BiCreditCard },
];