import { useEffect, useMemo, useState } from "react";

export default function useAddPackage({ packages, modulePackages, modulePackagePlans, plans }) {
  const [selectedModuleId, setSelectedModuleId] = useState(null);
  const [selectedModulePackageId, setSelectedModulePackageId] = useState(null);
  const [selectedModulePackagePlanId, setSelectedModulePackagePlanId] = useState(null);

  const availableModulePackages = useMemo(() => {
    return modulePackages
      .filter(
        (mp) => mp.module_id === selectedModuleId
      )
      .map((item) => ({
        ...item,
        package: packages.find((pkg) => pkg.id === item.package_id)
      }))
      .filter((item) => item.package)
  }, [selectedModuleId, packages, modulePackages])

  const availableModulePackagePlans = useMemo(() => {
    return modulePackagePlans
      .filter(
        (mpp) => mpp.module_package_id === selectedModulePackageId
      )
      .map((item) => {
        const plan = plans.find((plan) => plan.id === item.plan_id)

        return plan ? {
          module_package_plan_id: item.id,
          ...plan,
          price: item.price,
        } : null
      })
      .filter(Boolean)
  }, [selectedModulePackageId, modulePackagePlans, plans])

  const handleSelectModule = (id) => {
    setSelectedModuleId(id)
    setSelectedModulePackageId(null)
    setSelectedModulePackagePlanId(null)
  }

  const handleSelectModulePackage = (id) => {
    setSelectedModulePackageId(id);
    setSelectedModulePackagePlanId(null);
  };

  const handleSelectModulePackagePlan = (id) => {
    setSelectedModulePackagePlanId(id);
  }

  const handleEditModulePackagePlan = (modulePackagePlanId) => {
    if (!modulePackagePlanId) return

    const modulePackagePlan = modulePackagePlans.find((mpp) => mpp.id === modulePackagePlanId) ?? null

    if (!modulePackagePlan) return

    const modulePackage = modulePackages.find((mp) => mp.id === modulePackagePlan.module_package_id) ?? null

    if (!modulePackage) return

    setSelectedModuleId(modulePackage.module_id)
    setSelectedModulePackageId(modulePackage.id)
    setSelectedModulePackagePlanId(modulePackagePlanId)
  }

  const resetPackage = () => {
    setSelectedModuleId(null)
    setSelectedModulePackageId(null)
    setSelectedModulePackagePlanId(null)
  }

  return {
    selectedModuleId,
    selectedModulePackageId,
    selectedModulePackagePlanId,
    availableModulePackages,
    availableModulePackagePlans,

    handleSelectModule,
    handleSelectModulePackage,
    handleSelectModulePackagePlan,
    handleEditModulePackagePlan,
    resetPackage,
  }
}