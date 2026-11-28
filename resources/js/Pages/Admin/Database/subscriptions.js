import { companies } from "./companies";
import { modulePackagePlans } from "./modulePackagePlans";
import { modulePackages } from "./modulePackages";
import { modules } from "./modules";
import { packages } from "./packages";
import { plans } from "./plans";

// Subscriptions
export const subscriptions = [
  {
    id: 1,
    company_id: 1,
    module_package_plan_id: 1,
    price: 1200000,
    discount_amount: 100000,
    total_amount: 1100000,
    subscribed_at: "2026-01-01",
    expired_at: "2027-01-01",
    status: "active",
  },
  {
    id: 2,
    company_id: 1,
    module_package_plan_id: 2,
    price: 500000,
    discount_amount: 0,
    total_amount: 500000,
    subscribed_at: "2026-04-01",
    expired_at: "2027-04-01",
    status: "active",
  },
  {
    id: 3,
    company_id: 2,
    module_package_plan_id: 3,
    price: 800000,
    discount_amount: 50000,
    total_amount: 750000,
    subscribed_at: "2026-02-15",
    expired_at: "2027-02-15",
    status: "pending",
  },
];


export const getCompanyName = (companyId) => {
  return companies.find((company) => company.id === companyId).name ?? '';
}

export const getModulePackagePlanNames = (modulePackagePlanId) => {
  const modulePackagePlan = modulePackagePlans.find((mpp) => mpp.id === modulePackagePlanId)
  const modulePackage = modulePackages.find((mp) => mp.id === modulePackagePlan.module_package_id)
  const moduleName = modules.find((module) => module.id === modulePackage.module_id).name ?? ''
  const packageName = packages.find((pkg) => pkg.id === modulePackage.package_id).name ?? ''
  const planName = plans.find((plan) => plan.id === modulePackagePlan.plan_id).name ?? ''
  return `${moduleName} / ${packageName} / ${planName}`;
}