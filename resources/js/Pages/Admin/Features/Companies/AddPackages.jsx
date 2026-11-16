import { useEffect, useMemo, useState } from "react";
import { companies } from "../../Database/companies";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import FormStepInfo from "./Components/FormStepInfo";
import Card from "../../Components/Ui/Card";
import Button from "../../Components/Ui/Button";
import Input from "../../Components/Ui/Input";
import {
  BiBox,
  BiPackage,
} from "react-icons/bi";
import { CREATE_FORM_STEPS } from "./constants";
import { modules } from "../../Database/modules";
import useAddPackage from "./Hooks/use-add-package";
import { packages } from "../../Database/packages";
import RadioCard from "./Components/RadioCard";
import { plans } from "../../Database/plans";
import { modulePackages } from "../../Database/modulePackages";
import { modulePackagePlans } from "../../Database/modulePackagePlans";
import useFormStep from "./Hooks/use-form-step";
import PackageCartItem from "./Components/PackageCartItem";

export default function AddPackages({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs();

  const {
    selectedModuleId,
    selectedModulePackageId,
    selectedModulePackagePlanId,
    availableModulePackages,
    availableModulePackagePlans,
    handleSelectModule,
    handleSelectModulePackage,
    handleSelectModulePackagePlan,
    resetPackage,
  } = useAddPackage({
    packages,
    modulePackages,
    modulePackagePlans,
    plans
  });

  const {
    currentStepIndex,
    currentStep,
    handleNext,
    handlePrev,
    resetStep,
  } = useFormStep({
    steps: CREATE_FORM_STEPS,
    selectedModuleId,
    selectedModulePackageId,
    selectedModulePackagePlanId,
  })

  const [modulePackagePlanIds, setModulePackagePlanIds] = useState([]);
  const [discount, setDiscount] = useState(0);

  const company = useMemo(() => {
    return companies.find((item) => item.id === Number(id)) ?? null;
  }, [id]);

  const getCartPackages = (ids) =>
    ids.map((id) => {
      const mpp = modulePackagePlans.find((item) => item.id === id);
      const mp = modulePackages.find((item) => item.id === mpp?.module_package_id);
      const pkg = packages.find((item) => item.id === mp?.package_id);
      const module = modules.find((item) => item.id === mp?.module_id);
      const plan = plans.find((item) => item.id === mpp?.plan_id);

      return {
        module_package_plan_id: id,
        moduleName: module?.name ?? "",
        packageName: pkg?.name ?? "",
        planName: plan?.name ?? "",
        price: mpp?.price ?? 0,
      };
    }).filter((item) => item.moduleName && item.packageName && item.planName);

  const handleAdd = () => {
    setModulePackagePlanIds((prev) => {
      console.log("Previus id - ", prev)
      console.log("Current id - ", selectedModuleId)
      return [...prev, selectedModulePackagePlanId]
    });
    resetStep();
    resetPackage();
  }

  useEffect(() => {
    setBreadcrumbs([
      { label: "Companies", href: "/admin/companies" },
      {
        label: company?.name ?? "Unknown",
        href: company ? `/admin/companies/${company.id}` : undefined,
      },
      { label: "Add Packages" },
    ]);
  }, [setBreadcrumbs, company]);

  const subtotal = modulePackagePlanIds.length > 0 ? getCartPackages(modulePackagePlanIds)?.reduce((total, item) => total + Number(item.price), 0) : 0;

  const discountAmount = Math.min(
    Math.max(Number(discount) || 0, 0),
    subtotal
  );

  const total = subtotal - discountAmount;

  const formatCurrency = (amount) =>
    `${amount.toLocaleString("en-US")} MMK`;

  return (
    <div className="flex h-[calc(100vh-130px)] min-h-0 gap-4 overflow-hidden">

      {/* Left: Scrollable Package Selection */}
      <section className="min-w-0 flex-1 overflow-hidden">
        <Card
          title="Add packages"
          description="Follow these steps to add packages."
          className="h-full min-h-0 flex flex-col gap-2"
        >
          {/* Main Content */}
          <div className="flex flex-1 min-h-0 flex-col">

            {/* Fixed Step Info */}
            <FormStepInfo
              currentStepIndex={currentStepIndex}
            />

            {/* Scrollable Content */}
            <div className="mt-2 min-h-0 flex-1 overflow-y-auto hide-scrollbar">
              {currentStep === CREATE_FORM_STEPS[0] && (
                <section className="space-y-6">
                  {/* Choose Module */}
                  <div className="grid grid-cols-2 gap-2 p-4">
                    {modules.map((module, index) => (
                      <RadioCard
                        key={index}
                        name="module"
                        value={module.id}
                        label={module.name}
                        description={module.description ?? ''}
                        icon={BiBox}
                        selected={selectedModuleId === module.id}
                        onChange={handleSelectModule}
                      />
                    ))}
                  </div>
                </section>
              )}

              {currentStep === CREATE_FORM_STEPS[1] && (
                <section className="space-y-6">
                  {/* Choose Package */}
                  <div className="grid grid-cols-2 gap-2 p-4">
                    {availableModulePackages.map((item, index) => (
                      <RadioCard
                        key={index}
                        name="item"
                        value={item.package.id}
                        label={item.package.name}
                        description={item.package.description ?? ''}
                        icon={BiBox}
                        selected={selectedModulePackageId === item.id}
                        onChange={() => handleSelectModulePackage(item.id)}
                      />
                    ))}
                  </div>
                </section>
              )}

              {currentStep === CREATE_FORM_STEPS[2] && (
                <section className="space-y-6">
                  <div className="grid grid-cols-2 gap-2 p-4">
                    {availableModulePackagePlans.map((plan, index) => (
                      <RadioCard
                        key={index}
                        name="plan"
                        value={plan.id}
                        label={plan.name}
                        description={plan.price ?? ''}
                        icon={BiBox}
                        selected={selectedModulePackagePlanId === plan.module_package_plan_id}
                        onChange={() => handleSelectModulePackagePlan(plan.module_package_plan_id)}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Fixed Footer */}
          <div className="shrink-0 text-right">
            {currentStepIndex > 0 && (
              <Button
                onClick={handlePrev}
                variant="outline"
                className="me-2"
              >
                Prev
              </Button>
            )}

            {currentStepIndex === CREATE_FORM_STEPS.length - 1 ? (
              <Button
                onClick={handleAdd}
              >
                Add
              </Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </div>
        </Card>
      </section>

      {/* Right: Fixed Cart */}
      <aside className="w-[360px] shrink-0">
        <Card
          title="Packages Cart"
          description="Review your selected packages."
          className="flex h-full flex-col"
        >
          {/* Cart Items */}
          <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto hide-scrollbar">
            {modulePackagePlanIds.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
                  <BiPackage
                    size={24}
                    className="text-muted-foreground"
                  />
                </div>

                <p className="mt-3 text-sm font-medium">
                  Your cart is empty
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Selected packages will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {getCartPackages(modulePackagePlanIds)?.map((cartPackage, index) => (
                  <PackageCartItem
                    key={index}
                    cartPackage={cartPackage}
                    index={index}
                    onDelete={() =>
                      setModulePackagePlanIds((prev) =>
                        prev.filter(
                          (id) => id !== cartPackage.module_package_plan_id
                        )
                      )} />
                ))}
              </div>
            )}
          </div>

          {/* Price Summary - Always Visible */}
          <div className="mt-4 space-y-2 border-t border-dashed pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-xs text-muted-foreground">Subtotal</span>
              <span className=" text-xs font-medium">{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-muted-foreground">
                Discount
              </span>

              <div className="w-24">
                <Input placeholder="0" value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-dashed pt-3">
              <span className="text-sm font-semibold">
                Total
              </span>

              <span className="text-lg font-bold text-primary">
                {formatCurrency(total)}
              </span>
            </div>

            <div className="text-right">
              <Button block disabled={modulePackagePlanIds.length === 0}>
                Continue
              </Button>
            </div>
          </div>
        </Card>
      </aside>
    </div>
  );
}

AddPackages.layout = (page) => <AdminLayout>{page}</AdminLayout>;