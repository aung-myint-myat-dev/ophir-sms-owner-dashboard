import { useEffect, useMemo, useState } from "react";
import { companies } from "../../Database/companies";
import AdminLayout from "../../Layouts/AdminLayout";
import useBreadcurmbs from "../../Hooks/use-breadcrumbs";
import FormStepInfo from "./components/FormStepInfo";
import Card from "../../Components/Ui/Card";
import Button from "../../Components/Ui/Button";
import Input from "../../Components/Ui/Input";
import {
  BiBox,
  BiCreditCard,
  BiPackage,
} from "react-icons/bi";
import { CREATE_FORM_STEPS } from "./constants";
import { modules } from "../../Database/modules";
import { packages } from "../../Database/packages";
import RadioCard from "./components/RadioCard";
import { plans } from "../../Database/plans";
import { modulePackages } from "../../Database/modulePackages";
import { modulePackagePlans } from "../../Database/modulePackagePlans";
import useAddPackage from "./hooks/use-add-package";
import useFormStep from "./hooks/use-form-step";
import PackageCartItem from "./components/PackageCartItem";
import { formatCurrency } from "../../lib/utils";
import { DatePicker } from "../../Components/Ui/DatePicker";
import useInvoiceDetail from "./hooks/use-invoice-detail";
import { invoiceItems } from "../../Database/invoiceItems";

export default function Edit({ id }) {
  const { setBreadcrumbs } = useBreadcurmbs();
  const { invoice } = useInvoiceDetail(id);

  const {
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
    isStepValid,
  } = useFormStep({
    steps: CREATE_FORM_STEPS,
    selectedModuleId,
    selectedModulePackageId,
    selectedModulePackagePlanId,
  })

  const [modulePackagePlanIds, setModulePackagePlanIds] = useState([]);
  const [discount, setDiscount] = useState(0);

  const company = useMemo(() => {
    return companies.find((item) => item.id === Number(invoice?.company_id)) ?? null;
  }, [invoice]);

  const selectedModulePlackagePlanIds = useMemo(() => {
    return invoiceItems.filter((item) => item.invoice_id === invoice?.id).map((item) => item.module_package_plan_id);
  }, [invoice])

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
      const filtered = prev.filter((prevId) => {
        const prevPlan = modulePackagePlans.find(
          (item) => item.id === prevId
        );

        const prevModulePackage = modulePackages.find(
          (item) => item.id === prevPlan?.module_package_id
        );

        return (
          prevModulePackage?.module_id !== selectedModuleId
        );
      });

      return [...filtered, selectedModulePackagePlanId];
    });
    resetStep();
    resetPackage();
  }

  useEffect(() => {
    if (selectedModulePlackagePlanIds) {
      setModulePackagePlanIds(selectedModulePlackagePlanIds)
    }

  }, [invoice])

  useEffect(() => {
    setBreadcrumbs([
      { label: "Invoices", href: "/admin/invoices" },
      {
        label: invoice?.invoice_number ?? "INV",
        href: invoice ? `/admin/invoices/${invoice.id}` : undefined,
      },
      { label: "Edit Invoice" },
    ]);
  }, [setBreadcrumbs, invoice]);

  const subtotal = modulePackagePlanIds.length > 0 ? getCartPackages(modulePackagePlanIds)?.reduce((total, item) => total + Number(item.price), 0) : 0;

  const discountAmount = Math.min(
    Math.max(Number(discount) || 0, 0),
    subtotal
  );

  const total = subtotal - discountAmount;

  console.log(invoice)

  return (
    <div className="flex min-h-0 gap-4 overflow-hidden">

      {/* LEFT: PACKAGE CHOOSE SECTION */}
      {selectedModulePackagePlanId && (
        <section className="min-w-0 max-h-[calc(100vh-150px)] flex-1 overflow-hidden">
          <Card
            title="Edit Invoice packages"
            description="Select a package and follow these steps to edit and add packages."
            className="h-full min-h-0 flex flex-col gap-2"
          >
            <div className="flex flex-1 min-h-0 flex-col mt-4">

              {/* STEP INFO DISPLAY */}
              <FormStepInfo
                currentStepIndex={currentStepIndex}
              />

              {/* STEP CONTENT */}
              <div className="mt-4 min-h-0 flex-1 overflow-y-auto hide-scrollbar">
                {currentStep === CREATE_FORM_STEPS[0] && (
                  <section className="space-y-6">
                    {/* Choose Module */}
                    <div className="grid grid-cols-2 gap-4 p-4">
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
                    <div className="grid grid-cols-3 gap-4 p-4">
                      {availableModulePackages.map((item, index) => (
                        <RadioCard
                          key={index}
                          name="item"
                          value={item.package.id}
                          label={item.package.name}
                          description={item.package.description ?? ''}
                          icon={BiPackage}
                          selected={selectedModulePackageId === item.id}
                          onChange={() => handleSelectModulePackage(item.id)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {currentStep === CREATE_FORM_STEPS[2] && (
                  <section className="space-y-6">
                    <div className="grid grid-cols-3 gap-4 p-4">
                      {availableModulePackagePlans.map((plan, index) => (
                        <RadioCard
                          key={index}
                          name="plan"
                          value={plan.id}
                          label={plan.name}
                          description={formatCurrency(plan.price) ?? ''}
                          icon={BiCreditCard}
                          selected={selectedModulePackagePlanId === plan.module_package_plan_id}
                          onChange={() => handleSelectModulePackagePlan(plan.module_package_plan_id)}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>

            {/* CHOOSE PACKAGE STEP FOOTER */}
            <div className="shrink-0 text-right">
              {currentStepIndex > 0 && (
                <Button onClick={handlePrev} variant="outline" className="me-2" >Prev</Button>
              )}
              {currentStepIndex === CREATE_FORM_STEPS.length - 1 ? (
                <Button disabled={!isStepValid()} onClick={handleAdd} > Add </Button>
              ) : (
                <Button disabled={!isStepValid()} onClick={handleNext}>Next</Button>
              )}
            </div>
          </Card>
        </section>
      )}

      {/* RIGHT: PACKAGE CART */}
      <aside className={`${selectedModulePackagePlanId ? 'w-[380px]' : 'w-full'} shrink-0`}>
        <Card
          title={company ? company.name : 'Cart'}
          description={`Invoice No - ${invoice?.invoice_number}`}
          className="flex h-full flex-col"
        >
          {/* CART ITEM CONTAINER */}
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
                  // CART ITEMS
                  <PackageCartItem
                    key={index}
                    cartPackage={cartPackage}
                    index={index}
                    onDelete={() => {
                      setModulePackagePlanIds((prev) =>
                        prev.filter(
                          (id) => id !== cartPackage.module_package_plan_id
                        )
                      )
                      resetPackage();
                      resetStep();
                    }}
                    onEdit={() => handleEditModulePackagePlan(cartPackage.module_package_plan_id)} />
                ))}
              </div>
            )}
          </div>

          {/* PRICE SUMMARY */}
          <div className="mt-4 space-y-2 border-t border-dashed pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className=" text-sm font-medium">{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                Discount
              </span>

              <div className="w-36">
                <Input placeholder="0" disabled={modulePackagePlanIds.length === 0} value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                Contract Date
              </span>

              <div className="w-36 relative">
                <DatePicker />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-dashed py-3">
              <span className="text-sm font-semibold">
                Total
              </span>

              <span className="text-sm font-bold text-primary">
                {formatCurrency(total)}
              </span>
            </div>

            <div className="text-right">
              <Button disabled={modulePackagePlanIds.length === 0}>
                Save
              </Button>
            </div>
          </div>
        </Card>
      </aside>
    </div>
  );
}

Edit.layout = (page) => <AdminLayout>{page}</AdminLayout>;