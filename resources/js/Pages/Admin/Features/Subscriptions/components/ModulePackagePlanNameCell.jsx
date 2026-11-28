import { modulePackagePlans } from "../../../Database/modulePackagePlans"
import { modulePackages } from "../../../Database/modulePackages"
import { modules } from "../../../Database/modules"
import { packages } from "../../../Database/packages"
import { plans } from "../../../Database/plans"

export default function ModulePackagePlanNameCell({ modulePackagePlanID }) {
  const modulePackagePlan = modulePackagePlans.find((mpp) => mpp.id === modulePackagePlanID)

  const modulePackage = modulePackages.find((mp) => mp.id === modulePackagePlan.module_package_id)
  const moduleName = modules.find((module) => module.id === modulePackage.module_id).name ?? ''
  const packageName = packages.find((pkg) => pkg.id === modulePackage.package_id).name ?? ''
  const planName = plans.find((plan) => plan.id === modulePackagePlan.plan_id).name ?? ''

  return (
    <div className="p-2">
      <h2 className="font-semibold">{moduleName}</h2>
      <p className="text-xs text-muted-foreground mt-1">{packageName} / {planName}</p>
    </div>
  )
}